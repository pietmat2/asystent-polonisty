# Asystent polonisty: prototyp testowy

Aplikacja webowa (PWA) wspierająca nauczyciela polskiego w sprawdzaniu odręcznych wypracowań.
**AI podpowiada, nauczyciel decyduje.** Aplikacja nie wystawia ocen.

## Co robi
1. Robisz zdjęcie pracy telefonem i zamalowujesz palcem imię i nazwisko.
2. AI (Claude) przepisuje tekst i proponuje listę błędów: ortografia, interpunkcja, fleksja, składnia, leksyka, frazeologia i styl. Każda propozycja ma oznaczoną pewność.
3. Nauczyciel oznacza każdą propozycję jako ✓ trafną albo ✗ fałszywy alarm i dopisuje błędy przeoczone przez AI.
4. Aplikacja liczy trafność i wykrywalność. Wyniki eksportuje do CSV (otwiera się w Excelu i Arkuszach Google).

## Prywatność
- Z kodem dostępu zdjęcie przechodzi przez mały serwer pośredni (Supabase Edge Function `polonista`, region Frankfurt), który trzyma klucz API i niczego nie zapisuje. Z własnym kluczem API zdjęcie idzie bezpośrednio z telefonu do API Anthropic.
- Przed wysłaniem zdjęcie jest ponownie kodowane, co usuwa metadane (GPS, model telefonu). Zamalowane obszary są trwale zamalowane.
- Zdjęcia i wyniki są tylko w pamięci strony. Nic nie jest zapisywane na dysku ani na serwerze.
- Service worker zapisuje w pamięci podręcznej tylko pliki aplikacji, nigdy zdjęć ani odpowiedzi.
- **Wersja testowa: używaj fikcyjnych prac.** Przed użyciem prawdziwych prac uczniów trzeba rozmówić się z inspektorem ochrony danych w szkole i sprawdzić warunki przetwarzania danych u dostawcy API.

## Uruchomienie
1. GitHub → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. Otwórz adres strony na Androidzie w Chrome → menu ⋮ → *Dodaj do ekranu głównego*.
3. Serwer pośredni (żeby użytkownicy nie potrzebowali klucza): kod jest w `supabase/functions/polonista/index.ts`, wdrożony w projekcie Supabase `asystent-polonisty`. W panelu Supabase → Edge Functions → Secrets ustaw:
   - `ANTHROPIC_API_KEY`: klucz z console.anthropic.com, z **ustawionym miesięcznym limitem wydatków**,
   - `ACCESS_CODE`: kod, który przekazujesz użytkownikom.
4. Użytkownik wpisuje kod dostępu w Ustawieniach aplikacji. Kto ma własny klucz API, może go wpisać zamiast kodu.

## Test na ślepo
Napisz ręcznie 2–3 strony „pismem ucznia” z celowymi błędami i zapisz ich listę osobno. Sprawdź pracę w aplikacji, oceń propozycje AI, dopisz przeoczenia i porównaj wynik ze swoją listą.
