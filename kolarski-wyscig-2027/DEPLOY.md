# Publikacja strony na GitHub Pages

Strona jest statyczna: HTML, CSS i JavaScript. Nie wymaga serwera ani budowania.

## Kroki

1. Utwórz nowe repozytorium na GitHubie.
2. Wypchnij ten projekt do repozytorium.
3. Wejdź w `Settings -> Pages`.
4. W sekcji `Build and deployment` ustaw źródło na `GitHub Actions`.
5. Po pushu workflow `Deploy website to GitHub Pages` opublikuje katalog `kolarski-wyscig-2027/site`.
6. Link pojawi się w zakładce `Actions` oraz w `Settings -> Pages`.

Przykładowe komendy po utworzeniu pustego repo na GitHubie:

```powershell
git add .
git commit -m "Add race website"
git remote add origin https://github.com/TWOJ_LOGIN/TWOJE_REPO.git
git push -u origin master
```

Jeśli repo używa gałęzi `main`, zmień nazwę lokalnej gałęzi przed pushem:

```powershell
git branch -M main
git push -u origin main
```

## Co wysyłać znajomym

Po publikacji wysyłasz im publiczny link z GitHub Pages. Lokalnie strona nadal działa przez:

```text
kolarski-wyscig-2027/site/index.html
```
