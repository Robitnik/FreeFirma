# FreeFirma — дослідження ніші (станом на 16.12.2026)

> Позначки: **[ПІДТВ.]** — підтверджено офіційним джерелом (gov.pl / podatki.gov.pl / ZUS / сайт вендора); **[ВТОРИН.]** — вторинні джерела (блоги бухгалтерських сервісів, ЗМІ), між якими немає суперечностей; **[НЕВИЗН.]** — джерела суперечать одне одному, або це законопроєкт. Перед публікацією калькуляторів усі цифри треба ще раз звірити з Dz.U. / ZUS.

---

## 1. Правові факти: що стає обов'язковим у 2026–2027

### 1.1 KSeF (Krajowy System e-Faktur)

| Дата | Кого стосується | Статус |
|---|---|---|
| 1.02.2026 | Видача рахунків у KSeF: платники з продажем >200 млн PLN брутто у 2024 р. **Отримання** рахунків через KSeF — для всіх платників з NIP | [ПІДТВ.] [podatki.gov.pl](https://www.podatki.gov.pl/aktualnosci/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r) |
| 1.04.2026 | Усі інші, **включно зі звільненими від VAT** (podmiotowo/przedmiotowo), крім найменших | [ПІДТВ.] там само; [poradnikprzedsiebiorcy](https://poradnikprzedsiebiorcy.pl/-ksef-dla-podatnikow-zwolnionych-z-vat) |
| **1.01.2027** | Останній етап: ті, у кого місячний продаж за рахунками **≤10 000 PLN брутто**, а також рахунки, які видавали з каси / чеки з NIP покупця. Звільнення «до 10 тис./міс.» діяло **лише до 31.12.2026** | [ПІДТВ.] [podatki.gov.pl, 16.11.2026](https://www.podatki.gov.pl/aktualnosci/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r) |
| 1.01.2027 | Покупець (платник VAT / MPP), оплачуючи рахунок із KSeF, мусить вказати номер KSeF у переказі | [ПІДТВ.] там само |
| B2C | Рахунки для фізосіб без діяльності — **поза** обов'язком KSeF (art. 106ga ust. 2 pkt 4 ustawy o VAT); звільнений від VAT виставляє рахунок фізособі лише на її вимогу (art. 106b ust. 2) | [ВТОРИН.] [infor](https://ksiegowosc.infor.pl/podatki/vat/faktura/7529636,faktury-dla-konsumentow-w-2026-r-czy-mozna-wystawiac-w-ksef-jak-przekazac-nabywcy.html), [ksef.podatki.gov.pl/konsumenci](https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne) |
| Токени | Від 1.01.2027 автентифікацію в API KSeF 2.0 робимо **лише сертифікатами KSeF**, токени перестають працювати (останній день — 31.12.2026) | [ПІДТВ./НЕВИЗН.] [ksef.podatki.gov.pl — certyfikaty](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/certyfikaty-ksef/) |

**Штрафи** (art. 106ni ustawy o VAT): рахунок поза KSeF, коли він обов'язковий, — до **100% VAT** з рахунку; рахунок без VAT (наш випадок: звільнені) — до **18,7% суми брутто**. За закон. до кінця 2026 штрафи не застосовують. **16.09.2026 MF оголосило, що відстрочку продовжать до 31.12.2027**; станом на 17.11.2026 законопроєкт лежить у Сеймі → **[НЕВИЗН.]**, доки його не опублікують у Dz.U. Сам обов'язок KSeF з 1.01.2027 відстрочка не скасовує. Кримінально-фіскальна відповідальність (KKS art. 62) залишається.
Джерела: [KPMG alert](https://kpmg.com/pl/pl/wiedza/podatki/alert-podatkowy-przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r.html), [podatki.gov.pl](https://www.podatki.gov.pl/aktualnosci/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r), [infor — kary 100% / 18,7%](https://ksiegowosc.infor.pl/ksef/7603120,od-1-stycznia-2027-r-kary-w-ksef-wedlug-wskaznika-100-i-187-nie-bedzie-zlagodzenia-bo-przepisy-sa-juz-lagodne.html).

**Висновок для продукту:** з 1.01.2027 кожна JDG, яка виставляє рахунки фірмам (B2B), навіть з 1 рахунком на місяць і зі звільненням від VAT, мусить робити це через KSeF. Саме це і є головним «болем» нашої цільової аудиторії в січні 2027.

### 1.2 Електронні книги: JPK_PKPIR / JPK_EWP / JPK_ST (так званий JPK_PD)

| Група | Електронна книга обов'язкова з | Перша відправка JPK | Статус |
|---|---|---|---|
| Платники PIT, які подають **JPK_V7M** (місячний VAT) | 1.01.2026 | за 2026 р. — до 30.04.2027 (разом із терміном річної PIT) | [ПІДТВ.] [gov.pl/kas](https://www.gov.pl/web/kas/nowe-zasady-dokumentacji-ksiegowej-w-podatku-pit-od-2026-r-wazne-informacje), [ifirma](https://www.ifirma.pl/blog/jpk_pkpir-jpk_ewp-i-jpk_st-nowe-pliki-kontrolne-w-2026-od-kiedy-beda-obowiazkowe/) |
| **Усі інші**: JPK_V7K (квартальні), **звільнені від VAT**, ryczałt | **1.01.2027** | за 2027 р. — до 30.04.2028 (фактично **2.05.2028**, бо 30.04 — неділя, а 1.05 — свято) | [ВТОРИН.] [ifirma](https://www.ifirma.pl/blog/jpk_pkpir-jpk_ewp-i-jpk_st-nowe-pliki-kontrolne-w-2026-od-kiedy-beda-obowiazkowe/), [jpk.info.pl](https://jpk.info.pl/pliki-jpk/jpk-ewp/) |

- **Що саме:** книгу треба вести «przy użyciu programów komputerowych». Раз на рік, у термін річної декларації (15.02–30.04), відправляється файл: **JPK_EWP** (ryczałt — ewidencja przychodów), **JPK_PKPIR** (skala/liniowy — KPiR) і **JPK_ST** (основні засоби / WNiP, якщо вони є). Ці файли **не замінюють** PIT-28/36/36L. Правові підстави: art. 15 ust. 12 ustawy o ryczałcie (JPK_EWP), art. 24a ust. 1e ustawy o PIT (JPK_PKPIR/ST), art. 193a § 2 Ordynacji, розпорядження MF від 6.09.2025. [ifirma](https://www.ifirma.pl/blog/jpk_pkpir-jpk_ewp-i-jpk_st-nowe-pliki-kontrolne-w-2026-od-kiedy-beda-obowiazkowe/), [gov.pl/kas](https://www.gov.pl/web/kas/nowe-zasady-dokumentacji-ksiegowej-w-podatku-pit-od-2026-r-wazne-informacje)
- **Безкоштовні інструменти MF:** інтерактивні форми JPK_PD (MF обіцяло на кінець 12.2025) [gov.pl/kas](https://www.gov.pl/web/kas/nowe-zasady-dokumentacji-ksiegowej-w-podatku-pit-od-2026-r-wazne-informacje). Є також ІТ-проєкт «Rozbudowa aplikacji e-mikrofirma do obsługi JPK_PD» (JPK_PKPIR/EWP/ST), щодо якого висловлювався UODO, але дати запуску в джерелах немає → **[НЕВИЗН.]** [gov.pl attachment](https://www.gov.pl/attachment/edf30c0a-a322-4b83-abee-286f1a43c08b).
- **Штрафи:** окремої санкції саме за JPK_EWP в джерелах не знайшов. Застосовуються загальні правила: книга, яку ведуть з порушеннями, визнається «nierzetelna/wadliwa» (ryczałt → ризик втратити право на ryczałt за rok), а за неподання JPK — KKS (art. 80 — штраф за невиконання обов'язку надати дані). → **[НЕВИЗН.]**, перевірити з doradca podatkowy.
- Нюанс: деякі блоги згадують «31.03.2027» як термін для JPK_PKPIR — це **[НЕВИЗН.]**; офіційна прив'язка — до терміну PIT (30.04).

### 1.3 Інші факти, важливі для ЦА
- **Ліміт звільнення від VAT (zwolnienie podmiotowe, art. 113):** з 1.01.2026 — **240 000 PLN** (було 200 000); у 2027 не змінюється. Для тих, хто стартує посеред року, ліміт рахується пропорційно до кількості днів. [ПІДТВ.] [infor](https://ksiegowosc.infor.pl/wiadomosci/6852348,nowy-limit-zwolnienia-z-vat-od-2026-roku-240-tys-zl-sejm-uchwalil-nowelizacje-ustawy-o-podatku-od-towarow-i-uslug.html), [ifirma 2027](https://www.ifirma.pl/blog/vat-2027-ile-bedzie-wynosil-limit-podatku-vat-od-nowego-roku/)
- **Українці та JDG:** з **5.03.2026** відкрити **нову** JDG «на правах поляка» можуть лише окремі категорії (статус тимчасового захисту UKR, Karta Polaka, pobyt stały, rezydent UE, Niebieska Karta тощо). JDG, які відкрили раніше, можна вести далі (права набуті). Статус UKR чинний до **4.03.2027**. → **[ВТОРИН./НЕВИЗН.]** [hrappka](https://hrappka.pl/?p=63090), [kadry.infor](https://kadry.infor.pl/kadry/inne_formy_zatrudnienia/cudzoziemcy/7390433,status-ukr-nfz-800-pesel-czyli-kilka-waznych-zmian-dla-obywateli-ukrainy-w-2026-r.html), Dz.U. 2026 poz. 507 ([sejm](https://api.sejm.gov.pl/eli/acts/DU/2026/507/text.pdf)). Для SEO це окремий кластер з великим попитом («чи можу я відкрити JDG у 2027»).

---

## 2. Податкові форми, які має покрити MVP (лише потрібні розрахунки)

**Ставки й суми ZUS/здоров'я на 2027 р.** — за [Fakturownia, 27.11.2026](https://fakturownia.pl/aktualnosci/wysokosc-skladek-zus-2027-znamy-oficjalne-kwoty-dla-firm). Мінімальна зарплата 2027 — 4950 PLN, прогнозна середня — 10 033 PLN. Офіційний комунікат ZUS варто перевірити в січні.

| Блок | Що рахувати | Ключові параметри |
|---|---|---|
| **Ryczałt od przychodów ewidencjonowanych** | Податок = przychód × ставка, мінус 50% сплаченої składki zdrowotnej (відраховується від przychodu), мінус соціальний ZUS. Авансові платежі щомісяця або щокварталу до 20-го числа. Річна декларація PIT-28 подається до 30.04 | Ставки: 2% / 3% (торгівля, гастро) / 5,5% (виробництво, будівництво) / 8,5% (послуги; оренда до 100 тис., понад — 12,5%) / 10% / **12% (ІТ, PKWiU 62.01 тощо)** / 14% (медицина, інженери) / 15% / 17%. Ставку визначає **PKWiU**, а не PKD — тому потрібен довідник «вид діяльності → ставка». [podatki.gov.pl](https://www.podatki.gov.pl/pit/abc-pit/ryczalt-od-przychodow-ewidencjonowanych), [ifirma IT](https://www.ifirma.pl/blog/jaki-ryczalt-dla-programisty-85-czy-12-stawka-ryczaltu-dla-informatykow/) |
| **Skala podatkowa** | (дохід − ZUS społeczne) × 12% до 120 000, × 32% понад 120 000; kwota wolna 30 000 (зменшення податку на 3600). Річна декларація — PIT-36 | Składka zdrowotna = 9% доходу, min 432,54 (січ. 2027) → **445,50 PLN** з 02.2027; від податку не відраховується |
| **Podatek liniowy** | 19% доходу (+4% danina solidarnościowa понад 1 млн). Річна декларація — PIT-36L | Zdrowotna = 4,9% доходу, min як вище; відраховується в межах ліміту (2026: 14 100 PLN, ліміт на 2027 перевірити) [infakt](https://www.infakt.pl/blog/?p=81462) |
| **Zdrowotna — ryczałt** | 9% × (60% / 100% / 180% середньої зарплати за IV кв.) за річним przychodem ≤60 тис. / ≤300 тис. / >300 тис. | 2026: 498,35 / 830,58 / 1 495,04 PLN [ZUS](https://www.zus.pl/-/informacja-w-sprawie-podstawy-wymiaru-sk%C5%82adki-oraz-kwoty-sk%C5%82adki-na-ubezpieczenie-zdrowotne-w-2026-r.). **2027: ще не опубліковано** (GUS за IV кв. 2026 вийде в січні) → у калькуляторі потрібен параметр. Річне вирівнювання — до 20.05 |
| **ZUS społeczne** | 4 режими | **Ulga na start**: 6 повних місяців лише zdrowotna. **Preferencyjny** (24 міс.): база 1485 → 433,47 PLN (469,85 з chorobowe). **Mały ZUS Plus**: 36 міс. з 60, якщо przychód за попередній рік ≤120 000; база від доходу в межах 1485–6019,80. **Pełny**: база 6019,80 → 1904,66 PLN (2052,15 з chorobowe; FP 2,45% включно). Окремий випадок: JDG + umowa o pracę ≥ мінімалки → лише zdrowotna [norman](https://norman.finance/pl/ua/blog/yak-vidkryty-jdg) |
| **VAT** | Трекер ліміту 240 000 (пропорційно в рік старту), попередження на 80/90/100%. Для czynnych — JPK_V7M/V7K (реєстр + декларація, до 25-го числа) | Для MVP достатньо **звільнених від VAT** + генерації JPK_V7M як «later/premium» |
| **Річні декларації** | PIT-28 (ryczałt), PIT-36 (skala), PIT-36L (liniowy); термін 15.02–30.04 | MVP: формувати чернетку/підсумки та XML JPK_EWP/PKPIR; саму PIT можна подати через e-Urząd Skarbowy (передзаповнення) |

---

## 3. Конкуренти

| Сервіс | Ціна (нетто/міс.) | Безкоштовний тариф | KSeF | Мови UI | Сильні сторони | Слабкі сторони / скарги |
|---|---|---|---|---|---|---|
| **Faktura XL** ([cennik](https://www.fakturaxl.pl/cennik), [llms.txt](https://www.fakturaxl.pl/llms.txt)) | **Bezpłatny 0 zł** · **Pełny 9,99 zł** · **Pełny+Magazyn 19,99 zł**; -20% при оплаті за рік, -50% для фірм до 6 міс. | 0 zł «назавжди», **10 документів/міс.** (продаж і витрати разом), перші 90 днів — повний функціонал | Так, у всіх тарифах (token/сертифікат, відправка й отримання, UPO) | UI PL; рахунки 13 мовами | Ціна; JPK (V7, FA, **EWP, PKPiR**), KPiR, ZUS-DRA, 50+ звітів; API | Інтерфейс у стилі «старого» софту; без UA; немає податкових порад/онбордингу для новачків (власна оцінка) |
| **Fakturownia** ([cennik](https://fakturownia.pl/cennik.md)) | Micro 0 · Start 9,99 (12,49) · Standard 22,77 · Pro 39,99 · Pro Plus 66,77 (річний план) | **3 рахунки/міс.** | Так, у всіх | **PL, EN, FR, DE, ES, CZ, UA**; рахунки 29 мовами, двомовні | Найкращий мультимовний інвойсинг, є UA | Free дуже малий; бухгалтерія (самостійна) — окремий модуль ~19,99 [norman](https://norman.finance/pl/en/blog/free-accounting-software-poland); ціни вищі за iFirma/wFirma [freenance](https://freenance.io/przedsiebiorczosc/fakturownia-recenzja-2026-koszty-faktury-online-ksef-mala-firma/) |
| **inFakt** ([llms.txt](https://www.infakt.pl/llms.txt), [KSeF free](https://www.infakt.pl/ksef-za-darmo/)) | Faktury від 4,99 (річний); самостійна бухгалтерія ~39,90; з бухгалтером від 199 | **inFakt KSeF — безліміт документів, безкоштовно** (базові функції) | Так | Лише PL (за їхніми ж словами) | Безкоштовний безлімітний KSeF; мережа бухгалтерів | Free без бухгалтерії/звітів; без EN/UA; G2 3,3/5 (дуже мало відгуків) |
| **iFirma** ([cennik](https://www.ifirma.pl/cennik/)) | Додаток «від 0»; Faktura+ 12,50; бюро для ryczałt без VAT від **149**, з VAT від 211 | 3 рахунки/міс. | Так, у всіх пакетах | PL; бухгалтер англійською — +95 PLN | Сильний UX, велика спільнота, бюро | Free дуже обмежений; бюро дороге для 1–2 рахунків/міс. |
| **wFirma** ([freenance](https://freenance.io/przedsiebiorczosc/wfirma-recenzja-2026-koszty-pakiety-ksef-spolka-zoo-jdg-faktury/), [kluczesoft](https://kluczesoft.pl/pomoc/wiedza/porownania/najlepsze-oprogramowanie-ksiegowe)) | **[НЕВИЗН.]**: за freenance — Mini 0 / Standard 19 / Pro 39 / Premium 89; за kluczesoft — ~49/~89 брутто; ваш орієнтир ~60 PLN. Офіційний cennik рендериться JS, вручну не перевірив | Mini: 3 рахунки (за іншими даними — 10, або безліміт для «Fakturowanie i CRM») | Так, без доплати | PL (є перемикач EN) | e-commerce (Allegro, Baselinker), склад, KPiR, JPK_PKPiR | Перевантажений UI, слабша підтримка в чаті, free змушує переходити на платний тариф, проблеми з сертифікатами KSeF у працівників [pomoc.wfirma](https://pomoc.wfirma.pl/-jak-rozwiazac-problemy-z-integracja-ksef-w-systemie-wfirma-pl) |
| **Taxe** ([cennik](https://taxe.pl/cennik)) | Онлайн-бюро; перший місяць 1 zł + VAT; далі за cennik (на сторінці фігурує «…84 zł miesięcznie»; JS, не перевірено) | — | Так (бюро) | PL | «Ми подамо декларації та JPK за вас» | Модель бюро — завелика для 1–2 рахунків |
| **Norman** ([UA-блог](https://norman.finance/pl/ua/blog/yak-vidkryty-jdg)) — **прямий конкурент по UA-аудиторії** | ціни на сторінці немає | ? | так (JPK_V7, KPiR/EWP) | **PL/EN/UA-контент** | Планувальник JDG, CEIDG-1, AI-чат, багато SEO-контенту українською | Невідомий бренд; тарифи непрозорі |
| **e-mikrofirma (MF)** ([podręcznik IV.2026](https://podatki.gov.pl/media/kvdfxrjt/podręcznik-użytkownika-aplikacji-e-mikrofirma-kwiecień-2026.pdf), [KSeF narzędzia](https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef-i-inne-narzedzia/)) + Aplikacja Podatnika KSeF / mobilna | 0 zł | Усе безкоштовно | Так (інтеграція з KSeF з 2026) | PL | Державна, вхід через login.gov.pl / profil zaufany / e-dowód / банк; рахунки + реєстри VAT + JPK_V7 | Лише ewidencja VAT + JPK_VAT; **JPK_EWP/PKPIR поки немає** (проєкт розширення існує, без дати) [infor Q&A](https://ksiegowosc.infor.pl/podatki/vat/ewidencja-vat/774257,Aplikacja-emikrofirma-Ministerstwa-Finansow-funkcjonalnosci-problemy-pytania-i-odpowiedzi.html); «не є програмою ФК», ZUS/ryczałt не рахує, без VAT-marża, бюрократичний UX, тільки PL; JPK відправляється через перенаправлення в Klient JPK_WEB |

**Позиціювання FreeFirma.** Безкоштовний KSeF уже є в inFakt, Faktura XL (10/міс.), Fakturownia (3/міс.) та в MF. Отже, **«безкоштовні рахунки в KSeF» самі по собі не є УТП**. Вільна ніша виглядає так: *безкоштовно і без лімітів для 1–5 рахунків/міс.* + **JPK_EWP/PKPIR «з коробки»** + калькулятори податку/ZUS/zdrowotnej + **повноцінний UA/RU/EN-інтерфейс і пояснення простою мовою**. UA-інтерфейс серед великих гравців має лише Fakturownia, а Norman працює з UA-контентом.

**Обмеження дослідження скарг.** Реальних тредів Reddit/Facebook пошук майже не дав. Знайдені «відгуки» здебільшого походять із порівняльних блогів, які афілійовані з конкурентами. Рекомендую вручну переглянути: Opineo, Trustpilot, Google Maps, групу «wFirma» у FB (25 тис.+), групи «JDG/ФОП у Польщі», «Українці у Варшаві/Вроцлаві/Кракові», r/poland, r/Polska, r/warsaw (пошук «JDG accountant», «KSeF»).

---

## 4. Пошуковий попит і болі користувачів

**Болі (за джерелами та FAQ):**
1. «Чи мушу я з 2027 виставляти рахунки в KSeF, якщо я звільнений від VAT і маю 1 рахунок на місяць?» → так, для B2B.
2. Сертифікат KSeF замість токена з 2027: як отримати й кому надати доступ.
3. Яку ставку ryczałtu обрати (PKWiU, ІТ 12% чи 8,5%).
4. Скільки я реально заплачу (ZUS + zdrowotna + податок) у кожній формі → «на руки».
5. Ulga na start → preferencyjny → Mały ZUS Plus: коли який режим і які терміни.
6. Що таке JPK_EWP, чи потрібна книга в електронній формі, чим її вести безкоштовно.
7. Українці: чи можна відкрити/продовжити JDG після змін 03.2026, PESEL UKR, CEIDG-1 без profil zaufany, NIP/REGON.
8. Рахунок для клієнта з ЄС/України (валюта, reverse charge, VAT-UE / «import usług»).
9. Чи потрібна каса (поріг 20 000 PLN для B2C).

**Кластери ключових слів (частотність перевірити в Google Keyword Planner / Ahrefs / Senuto):**

| Кластер | PL | UA | RU | EN |
|---|---|---|---|---|
| KSeF | ksef dla jdg, ksef zwolniony z vat, ksef 2027 mali podatnicy, certyfikat ksef jak uzyskać, faktura ksef za darmo, ksef kary | KSeF що це, як виставити фактуру в KSeF, KSeF для ФОП Польща | KSeF что это, фактура KSeF Польша | KSeF sole trader, KSeF free invoice |
| Фактура | jak wystawić fakturę jdg, faktura bez vat wzór, faktura zwolniony z vat podstawa prawna, faktura dla klienta z UE | як виставити фактуру в Польщі, фактура польща ФОП, рахунок-фактура JDG зразок | как выставить фактуру в Польше, фактура JDG образец | how to issue invoice Poland JDG |
| JPK/книги | jpk_ewp co to, jpk_ewp termin, ewidencja przychodów ryczałt wzór / online, jpk_pkpir, kpir online za darmo | JPK_EWP що це, облік доходів ryczałt | JPK_EWP что это | JPK_EWP explained |
| Калькулятори | ryczałt kalkulator, kalkulator b2b 2027, ile na rękę jdg, kalkulator zus 2027, składka zdrowotna 2027 ryczałt, ryczałt czy liniowy | калькулятор JDG, скільки податків платить ФОП у Польщі, ZUS 2027 скільки | калькулятор налогов JDG, сколько платить ZUS | Poland B2B calculator, JDG tax calculator |
| Форма оподаткування | stawka ryczałtu dla programisty, ryczałt 8,5 czy 12, mały zus plus warunki, ulga na start | ryczałt чи liniowy, яка ставка ryczałt для IT, мала ZUS | ryczałt или liniowy, ставка ryczałt IT | ryczałt vs linear tax |
| Старт JDG | jak założyć jdg, ceidg-1 krok po kroku, pkd dla programisty | як відкрити JDG, як відкрити ФОП у Польщі 2027, JDG PESEL UKR, JDG після 5 березня 2026 | как открыть JDG в Польше, ИП в Польше | how to open JDG Poland foreigner |
| Річна звітність | pit-28 jak wypełnić, pit-36l termin, roczne rozliczenie zdrowotnej | PIT-28 як заповнити, річна декларація JDG | PIT-28 как заполнить | PIT-28 guide |
| VAT | limit vat 2027, kiedy przejść na vat, jpk_v7m jak złożyć | ліміт VAT 240 тис. | лимит VAT Польша | VAT exemption limit Poland |

---

## 5. Продуктові рекомендації

### 5.1 Онбординг «7 питань → готовий профіль»
1. NIP → автоматичне заповнення з GUS/REGON і Білого списку (назва, адреса, статус VAT, дата початку).
2. «Чим займаєтесь?» (вибір зі списку людською мовою → PKWiU → ставка ryczałtu, з поясненням).
3. Форма оподаткування (якщо не знаєте — калькулятор-порівняння прямо в онбордингу).
4. Режим ZUS (дата старту → ulga/preferencyjny/MZP визначаються автоматично; є чекбокс «маю umowę o pracę»).
5. Статус VAT (звільнений / czynny) + лічильник ліміту.
6. KSeF: майстер «як отримати сертифікат KSeF і підключити» (скріни, UA/PL).
7. Мова інтерфейсу та рахунків (PL+UA/EN двомовні).
→ Дашборд: «Цього місяця: заплатити ZUS X до 20-го, аванс PIT Y, рахунків Z, ліміт VAT N%».

### 5.2 MVP (до 1.01.2027 — фактично вже зараз, пріоритети)
**Must-have:**
- Виставлення рахунку (bez VAT / VAT) з відправкою в KSeF (API 2.0, автентифікація сертифікатом), отримання UPO/номера KSeF, PDF з QR-кодом KSeF, режим offline + пізніша відправка.
- Отримання вхідних рахунків з KSeF (обов'язок отримання — для всіх).
- **Ewidencja przychodów** (ryczałt), яка формується автоматично з рахунків + ручний przychód (B2C без рахунку), експорт **JPK_EWP XML** (перша відправка — до 2.05.2028, але книгу треба вести з 1.01.2027).
- Калькулятор місячних зобов'язань (ryczałt + zdrowotna + ZUS) та нагадування про терміни (ZUS до 20-го, PIT до 20-го).
- Інтерфейс PL/UA (EN/RU — швидко слідом).
- Публічні калькулятори (SEO-магніти, без реєстрації): **«B2B/JDG na rękę 2027: ryczałt vs skala vs liniowy»**, **«Składka zdrowotna 2027»**, **«ZUS 2027 (ulga/pref/MZP/pełny)»**, **«Stawka ryczałtu — znajdź po zawodzie»**, **«Limit VAT 240k — ile mi zostało»**, **«Czy muszę używać KSeF?» (квіз на 3 кліки)**.

**Next (Q1–Q2 2027):** KPiR + JPK_PKPIR (skala/liniowy), облік витрат з KSeF, JPK_ST, чернетки PIT-28/36/36L, річне вирівнювання zdrowotnej, рахунки в валюті / клієнти з ЄС, повторювані рахунки, мобільний PWA.
**Later / Premium (~10 PLN):** JPK_V7M/K для czynnych VAT, банк-імпорт/звірка платежів, нагадування боржникам, кілька фірм, експорт для бухгалтера, «перевірка бухгалтером» як партнерська послуга.

### 5.3 SEO-гайди (по одному на кожен кластер, PL+UA)
«KSeF 2027 dla małej JDG zwolnionej z VAT», «Certyfikat KSeF krok po kroku», «JPK_EWP — co to i jak wysłać», «Jak wystawić pierwszą fakturę JDG», «Як відкрити JDG у 2027 (після змін 03.2026)», «ZUS 2027 — таблиця», «PIT-28 krok po kroku».

### 5.4 Регуляторні обмеження для провайдера
- **KSeF API:** публічне, ліцензія/акредитація для софту **не потрібна**. Є тестове середовище (ksef-test.mf.gov.pl) і Demo. Автентифікація: сертифікат KSeF користувача, або користувач надає в KSeF права нашому суб'єкту (NIP FreeFirma) і ми працюємо в його контексті. Токени 1.0 несумісні з 2.0, з 2027 — лише сертифікати. Приватні ключі зберігати в KMS/HSM; у тесті — лише анонімізовані дані. [ksef — wsparcie integratorów](https://ksef.podatki.gov.pl/ksef-na-okres-obligatoryjny/wsparcie-dla-integratorow), [zasady kluczy/tokenów](https://ksef.podatki.gov.pl/wyjasnienia/przypominamy-o-zasadach-poprawnego-korzystania-ze-srodowiska-produkcyjnego-systemu-ksef-20-w-zakresie-kluczy-kryptograficznych-oraz-certyfikatow-i-tokenow-ksef/)
- **Відправка JPK:** через API шлюзу JPK MF; підпис кваліфікованим ЕП / Profil Zaufany / «dane autoryzujące» (сума доходу). MVP: генеруємо XML і проводимо користувача через e-Urząd Skarbowy / Klient JPK_WEB, а пряма відправка — пізніше.
- **RODO/GDPR:** щодо даних акаунта ми — адміністратор (administrator); щодо даних контрагентів у рахунках — процесор (podmiot przetwarzający): потрібна umowa powierzenia (DPA) у ToS, реєстр операцій обробки, хостинг у ЄС, шифрування, DPIA бажано. Зберігання: книги/рахунки — 5 років від кінця податкового року (Ordynacja art. 86/88). KSeF сам зберігає рахунки 10 років, але книгу і JPK користувачу треба мати 5 років.
- **Ліцензії:** продаж програми для рахунків/книги ліцензії не потребує. **Податкові консультації** — регульована діяльність (ustawa o doradztwie podatkowym) → калькулятори й гайди з дисклеймером «informacja, nie porada podatkowa»; персональні поради — лише через партнерів-doradców. **Послугове ведення книг за клієнта** (як бюро) потребує ОС-страхування (ustawa o rachunkowości art. 76a–76b) і робить нас obowiązaną instytucją AML → у MVP **не** вести книги «за клієнта», лише інструмент self-service.
- **Монетизація:** донати/преміум — нам потрібна власна JDG/sp. z o.o., рахунки за преміум у KSeF (B2B), оператор платежів (P24/Stripe), Regulamin świadczenia usług drogą elektroniczną (UŚUDE), споживчі права (14 днів відмови для B2C, якщо преміум купує фізособа).
- **Доступність/безпека:** 2FA, вхід через login.gov.pl для приватного софту недоступний (лише публічні сервіси), тому використовуємо email/Google/Passkey.

---
*Підготовлено 16.12.2026. Головні невизначеності: (1) чи ухвалять закон про відстрочку штрафів KSeF до кінця 2027; (2) суми zdrowotnej на ryczałcie у 2027 (публікація ZUS у січні 2027); (3) офіційні ціни wFirma/Taxe; (4) терміни розширення e-mikrofirma на JPK_EWP; (5) точні правила JDG для громадян України після 5.03.2026.*
