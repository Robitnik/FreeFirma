---
name: django-tests
description: Написання й запуск Django-тестів у FreeFirma — unittest-класи (не pytest), прогін у Docker через poetry, реальний Postgres, еталонні приклади для податків і XSD-валідація JPK. Use when: написати чи полагодити тести, регресійний тест на баг, покрити модуль, "прожени тести", фінальна перевірка задачі перед переносом плану в docs/done.
---

# Тести Django у FreeFirma

Адаптовано зі скіла MoonAnime (2026-12-16). Каркасу проєкту ще немає — коли з'явиться, допиши сюди
точні команди, ім'я сервісу й знайдені пастки (як у розділі 4).

## 0. Стек — не вигадуй інший

- Лише стандартний раннер Django: `django.test.TestCase` / `SimpleTestCase`, `unittest.mock`.
  **pytest, factory_boy, model_bakery не додаємо** без окремого рішення в плані.
- Тестова БД — Postgres у Docker (той самий движок, що й прод: `DecimalField`, `JSONField`, колації
  поводяться інакше в sqlite).
- Python/Django на хості немає: усе через Docker.

## 1. Прогін

```bash
docker compose exec web poetry run python manage.py test --noinput                 # усе
docker compose exec web poetry run python manage.py test invoices --noinput        # застосунок
docker compose exec web poetry run python manage.py test taxes.tests.test_ryczalt.RyczaltTests.test_x -v2 --noinput
```

- `--noinput` обов'язковий — інакше залишена тестова БД питає підтвердження й висне.
- Ганяй застосунок, який чіпаєш; повний набір — на фінальній перевірці.
- Baseline — окремий `git worktree`, **ніколи `git stash`**.

## 2. Де лежать тести

- Мало тестів → `<app>/tests.py`. Багато → пакет `<app>/tests/`: `__init__.py`, `base.py`,
  `test_<область>.py`, `test_regressions.py`. Переходиш на пакет — **видали `tests.py`**.
- Еталонні дані (приклади розрахунків, зразки XML, XSD) — `<app>/tests/fixtures/` з README, звідки
  кожен приклад (норма, офіційний приклад, перевірено партнером — дата).

## 3. Каркас

```python
"""Що покриває модуль і чому саме так (українською, про «чому», а не «що»)."""
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse


class InvoiceAccessTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        User = get_user_model()
        cls.owner = User.objects.create_user("owner@example.com", password="x")
        cls.stranger = User.objects.create_user("stranger@example.com", password="x")

    def test_stranger_cannot_open_foreign_invoice(self):
        # IDOR — головний ризик бухгалтерського сервісу: чужа фактура → 404, не 200.
        self.client.force_login(self.stranger)
        ...
```

## 4. Пастки

| Пастка | Що робити |
|---|---|
| `float` у тесті чи коді (`0.1 + 0.2`) | Лише `Decimal("…")` з рядка; `assertEqual` з `Decimal`, не `assertAlmostEqual` |
| Код читає «зараз» (податковий рік, термін сплати, ліміти) | Заморожуй `mock.patch("django.utils.timezone.now", …)`; у коді — лише `timezone.now()`, не `date.today()`. Тест на межі року (31.12/01.01) — обов'язковий для всього, що залежить від дати |
| Ставки/ліміти зміняться в новому році | Тест фіксує рік явно (`rules_for(2027)`), а не «поточний» |
| `.delay()` / `.apply_async()` → реальний брокер | `patch("<app>.tasks.<task>.delay")`; логіку задачі тестуй прямим викликом |
| Зовнішні сервіси: KSeF, e-Deklaracje, GUS/REGON, biała lista VAT, NBP, платіжки | Завжди `patch` у місці використання. Жодної реальної мережі |
| Генерація PDF/файлів пише на диск | `TemporaryDirectory` + `override_settings(MEDIA_ROOT=…)` |
| Переклади: тест бачить англійський рядок замість польського | `translation.override("pl")` у тесті; `compilemessages` перед прогоном |

## 5. Що саме тестувати (за пріоритетом)

1. **Податки й внески** — на еталонних прикладах: офіційні приклади з podatki.gov.pl/ZUS, приклади,
   перевірені партнером, межові випадки (поріг ліміту, нульовий дохід, від'ємний результат, перехід року).
   Кожен тест посилається на джерело прикладу в докстрінгу.
2. **XML (JPK, KSeF)** — валідація за XSD із репо + перевірка ключових значень (суми, NIP, період).
   Невалідний XML — червоний тест.
3. **Баг → спершу червоний тест, потім фікс.** Клас у `test_regressions.py` з докстрінгом
   «БУЛО: що зламано / чим загрожувало / як відтворити».
4. **Доступ і IDOR.** Анонім → 302/403; чужий об'єкт (фактура, контрагент, запис обліку) → 404.
   Тест, що обходить усі URL-и застосунку.
5. **Некоректний ввід → 4xx, не 500.** Неправильний NIP (контрольна сума), від'ємні суми, дати поза роком.
6. **SEO-сторінки:** статус 200 для кожної мови, `hreflang`/`canonical` на місці, один `<h1>`,
   сторінка є в `sitemap.xml`.
7. **N+1:** `assertNumQueries` — кількість запитів не росте з кількістю рядків.
8. **Контракт JSON** REST API: статус + ключі/типи, які читає фронтенд.

## 6. Звіт

У відповіді користувачу і в `docs/done/<план>.md`: скільки тестів прогнано / пройшло / впало,
імена червоних з причиною, і які з них червоні ще до твоїх змін (baseline). "Не запускав" — так і
пиши, з причиною.
