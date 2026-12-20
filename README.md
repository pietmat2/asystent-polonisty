# Asystent polonisty: prototyp testowy

Aplikacja webowa (PWA) wspierająca nauczyciela polskiego w sprawdzaniu odręcznych wypracowań.
**AI podpowiada, nauczyciel decyduje.** Aplikacja proponuje punkty, ale każde kryterium zatwierdza nauczyciel.

## Co robi
1. Zakładasz zestaw, np. „4b”: rodzaj pracy, temat, wytyczne oraz kryteria z punktami. Domyślne są cztery kryteria matury podstawowej (35 pkt), a dla egzaminu ósmoklasisty osiem kryteriów z tabeli egzaminatora (20 pkt). Gdy nauczyciel nie doda własnych wytycznych, AI ocenia rozprawkę ósmoklasisty według kryteriów CKE, w tym progów: ortografia 2 pkt do 1 błędu, 1 pkt przy 2–3, 0 pkt od 4; interpunkcja 1 pkt do 5 błędów.
2. Robisz zdjęcia prac jedna po drugiej i zamalowujesz palcem imię i nazwisko.
3. AI (Claude) przepisuje tekst, wskazuje błędy i proponuje punkty za każde kryterium z krótkim uzasadnieniem. Czyta bieżącą pracę i jedną na zapas.
4. Zatwierdzasz kryteria po kolei albo zmieniasz punkty. W kryterium języka dotykasz błędu, żeby zmienić jego typ, odrzucić go albo oznaczyć jako źle odczytany. Pominięte błędy dopisujesz.
5. Na koniec zestawu widzisz punkty wszystkich prac, średnią i najczęstszy błąd. Wyniki pobierasz jako CSV, a komentarze dla uczniów drukujesz.

## Zasady językowe
Do każdego polecenia dla AI dołączane są opisy siedmiu kategorii błędów (podział za [Dobrym słownikiem](https://dobryslownik.pl/kompendium-regul-jezykowych/regula/492/), opisy własne) i [pisownia obowiązująca od 1 stycznia 2026](https://www.gov.pl/web/uw-pomorski/od-1-stycznia-2026-r---ortografia-i-interpunkcja-po-nowemu). Zgodnie z komunikatem CKE w latach 2026–2030 uznawana jest też pisownia dotychczasowa, więc asystent nie zgłasza żadnej z nich.

## Wytyczne
Przy zakładaniu zestawu można dodać wytyczne sprawdzania: zdjęciem, plikiem PDF lub TXT albo wklejonym tekstem. Zdjęcie jest raz przepisywane przez AI na tekst, który można poprawić. Wytyczne są zapisane w telefonie osobno dla matury, pracy klasowej i innych prac. AI proponuje punkty według nich.

## Sprawdziany z kluczem odpowiedzi
Dla prostych sprawdzianów wybierz rodzaj pracy „Sprawdzian z kluczem” i dodaj klucz: zdjęciem, plikiem PDF lub TXT albo tekstem, po jednym zadaniu w linii, np. `2a. epitet, porównanie (2 pkt)`. Bez podanych punktów zadanie jest za 1 pkt. W polu „Dodatkowe wytyczne” można dopisać zasady, np. żeby nie odejmować punktów za ortografię. AI porównuje odpowiedzi ucznia z kluczem, a nauczyciel poprawia punkty i zatwierdza całą pracę na jednym ekranie. Klucz należy do jednego zestawu.

## Jak asystent się uczy
Model nie jest trenowany. Po zatwierdzeniu pracy do pamięci w telefonie trafiają poprawki nauczyciela: odrzucone błędy (z powodem), zmienione typy, dopisane błędy i różnice w punktach. Przy następnej pracy aplikacja dołącza do polecenia powtarzające się pomyłki. „Pamięć asystenta” w ustawieniach pokazuje, jaka część wskazanych błędów była trafna w kolejnych pracach. Błąd, którego nauczyciel nie odrzucił, liczy się jako trafny. Pamięć można wyłączyć, wyczyścić, zapisać do pliku i wczytać na innym telefonie. Pamiętanych jest ostatnich 200 prac.

## Prywatność
- Brak własnego serwera. Domyślnie zdjęcie idzie z telefonu przez usługę Puter (puter.com, model „User-Pays”) do modelu Claude: użytkownik loguje się do darmowego konta Puter, a koszt pokrywa jego darmowy miesięczny limit. Z własnym kluczem API zdjęcie idzie bezpośrednio do API Anthropic.
- Przed wysłaniem zdjęcie jest ponownie kodowane, co usuwa metadane (GPS, model telefonu). Zamalowane obszary są trwale zamalowane.
- Zdjęcia, tekst i oceny są zapisane w telefonie (IndexedDB), żeby można było przerwać i wrócić. Zdjęcia zestawu usuwa się na ekranie końcowym, a wszystkie prace w ustawieniach.
- Czcionki są pobierane z Google Fonts.
- Pamięć asystenta zapisuje w telefonie krótkie cytaty błędów i oceny nauczyciela. Część z nich jest wysyłana do AI jako wskazówki przy kolejnych pracach.
- Service worker zapisuje w pamięci podręcznej tylko pliki aplikacji, nigdy zdjęć ani odpowiedzi.
- **Wersja testowa: używaj fikcyjnych prac.** Przed użyciem prawdziwych prac uczniów trzeba rozmówić się z inspektorem ochrony danych w szkole i sprawdzić warunki przetwarzania danych u dostawcy API.

## Uruchomienie
1. GitHub → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. Otwórz adres strony na Androidzie w Chrome i dotknij *Zainstaluj aplikację* (albo menu ⋮ → *Dodaj do ekranu głównego*). Aplikacja trafi na listę aplikacji i będzie się sama aktualizować.
3. Użytkownik w Ustawieniach klika „Zaloguj się lub załóż konto” i zakłada darmowe konto Puter (raz). Nie potrzeba klucza API ani konta Claude. Kto ma własny klucz API Anthropic, może go wpisać zamiast tego.

## Test na ślepo
Napisz ręcznie 2–3 strony „pismem ucznia” z celowymi błędami i zapisz ich listę osobno. Sprawdź pracę w aplikacji, popraw propozycje AI, dopisz przeoczenia i porównaj wynik ze swoją listą.
