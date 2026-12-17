# Asystent polonisty: prototyp testowy

Aplikacja webowa (PWA) wspierająca nauczyciela polskiego w sprawdzaniu odręcznych wypracowań.
**AI podpowiada, nauczyciel decyduje.** Aplikacja nie wystawia ocen.

## Co robi
1. Robisz zdjęcie pracy telefonem i zamalowujesz palcem imię i nazwisko.
2. AI (Claude) przepisuje tekst i proponuje listę błędów: ortografia, interpunkcja, fleksja, składnia, leksyka, frazeologia i styl. Każda propozycja ma oznaczoną pewność.
3. Nauczyciel oznacza każdą propozycję jako ✓ trafną albo ✗ fałszywy alarm i dopisuje błędy przeoczone przez AI.
4. Aplikacja liczy trafność i wykrywalność. Wyniki eksportuje do CSV (otwiera się w Excelu i Arkuszach Google).

## Zasady językowe
Do każdego polecenia dla AI dołączane są opisy siedmiu kategorii błędów (podział za [Dobrym słownikiem](https://dobryslownik.pl/kompendium-regul-jezykowych/regula/492/), opisy własne) i [pisownia obowiązująca od 1 stycznia 2026](https://www.gov.pl/web/uw-pomorski/od-1-stycznia-2026-r---ortografia-i-interpunkcja-po-nowemu). Zgodnie z komunikatem CKE w latach 2026–2030 uznawana jest też pisownia dotychczasowa, więc asystent nie zgłasza żadnej z nich.

## Wytyczne
W karcie „Zadanie i kryteria” można dodać wytyczne sprawdzania: zdjęciem, plikiem PDF lub TXT albo wklejonym tekstem. Zdjęcie jest raz przepisywane przez AI na tekst, który można poprawić. Wytyczne są zapisane w telefonie osobno dla matury, pracy klasowej i innych prac. Raport zawiera obserwacje do każdego kryterium, bez punktów.

## Jak asystent się uczy
Model nie jest trenowany. Każda ocena nauczyciela (✓, ✗ z powodem, dopisany błąd) trafia do pamięci w telefonie. Przy następnej pracy aplikacja dołącza do polecenia powtarzające się pomyłki, przeoczone błędy i słabsze kategorie. Karta „Pamięć asystenta” pokazuje trafność w kolejnych pracach, więc widać, czy to naprawdę pomaga. Pamięć można wyłączyć, wyczyścić, zapisać do pliku i wczytać na innym telefonie. Pamiętanych jest ostatnich 200 prac.

## Prywatność
- Brak własnego serwera. Domyślnie zdjęcie idzie z telefonu przez usługę Puter (puter.com, model „User-Pays”) do modelu Claude: użytkownik loguje się do darmowego konta Puter, a koszt pokrywa jego darmowy miesięczny limit. Z własnym kluczem API zdjęcie idzie bezpośrednio do API Anthropic.
- Przed wysłaniem zdjęcie jest ponownie kodowane, co usuwa metadane (GPS, model telefonu). Zamalowane obszary są trwale zamalowane.
- Zdjęcia i transkrypcja są tylko w pamięci strony i nie są nigdzie zapisywane.
- Pamięć asystenta zapisuje w telefonie krótkie cytaty błędów i oceny nauczyciela. Część z nich jest wysyłana do AI jako wskazówki przy kolejnych pracach.
- Service worker zapisuje w pamięci podręcznej tylko pliki aplikacji, nigdy zdjęć ani odpowiedzi.
- **Wersja testowa: używaj fikcyjnych prac.** Przed użyciem prawdziwych prac uczniów trzeba rozmówić się z inspektorem ochrony danych w szkole i sprawdzić warunki przetwarzania danych u dostawcy API.

## Uruchomienie
1. GitHub → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. Otwórz adres strony na Androidzie w Chrome i dotknij *Zainstaluj aplikację* (albo menu ⋮ → *Dodaj do ekranu głównego*). Aplikacja trafi na listę aplikacji i będzie się sama aktualizować.
3. Użytkownik w Ustawieniach klika „Zaloguj się / załóż konto” i zakłada darmowe konto Puter (raz). Nie potrzeba klucza API ani konta Claude. Kto ma własny klucz API Anthropic, może go wpisać zamiast tego.

## Test na ślepo
Napisz ręcznie 2–3 strony „pismem ucznia” z celowymi błędami i zapisz ich listę osobno. Sprawdź pracę w aplikacji, oceń propozycje AI, dopisz przeoczenia i porównaj wynik ze swoją listą.
