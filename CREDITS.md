# Quellen und Lizenzen
- Inhalte (Dialoge, Übersetzungen, Wörterbuch, Fragen): eigens für diese App geschrieben.
- Icons: Lucide (https://github.com/lucide-icons/lucide) – ISC License (teilweise MIT/Feather), siehe assets/icons/LICENSE-lucide.txt.
- Audio (alle Satz- und Wortaufnahmen, seit Version 3): offline erzeugt mit Piper TTS (https://github.com/OHF-Voice/piper1-gpl, GPL-3.0 – nur als Werkzeug benutzt, nicht Teil der App), Nachbearbeitung mit ffmpeg/Rubber Band (Tonhöhe, Formanten erhalten).
  Stimmen:
  - de_DE-thorsten-high und de_DE-thorsten-medium (https://huggingface.co/rhasspy/piper-voices, MIT; Datensatz Thorsten-Voice von Thorsten Müller, CC0) – „Thorsten“, „Thorsten (tief)“, „Thorsten (hell)“.
  - de_DE-lila_hokuspokus-high (https://huggingface.co/mahihossain/lila-piper-voices-de): Feinabstimmung von thorsten-high auf dem HUI-Audio-Corpus-German, Sprecherin „Hokuspokus“ (LibriVox-Aufnahmen gemeinfreier Texte, public domain). Laut Lizenzdatei des Modells „as-is, for research use; re-check upstream terms before commercial use“ – diese App ist ein kostenloses, nicht-kommerzielles Lernprojekt. – „Lila“, „Lila (hell)“, „Lila (tief)“.
  - Hinweis: Wie alle Piper-Stimmen gehen diese auf das lessac-Basismodell zurück (Blizzard-2013-Datensatz, Lizenz laut Modellkarte offener Prüfpunkt).
  Frühere Aufnahmen (bis Commit 51f84cc) nutzten zusätzlich kerstin-low, karlsson-low, ramona-low; sie wurden ersetzt, weil sie „ü“ und den ich-Laut falsch aussprachen.
- Schriften: Inter, Noto Sans Arabic, Cairo – SIL Open Font License 1.1.
- Optionale Online-Übersetzung: MyMemory API (https://mymemory.translated.net), nur auf Knopfdruck.
- Idee „Wort antippen → Übersetzung“: inspiriert von Lute v3 (MIT) und Lector (AGPL, kein Code übernommen).
- QR-Code (nur in der Backup-Seite, wenn die Daten kurz genug sind): qrcode-generator von Kazuhiko Arase (MIT, https://github.com/kazuhikoarase/qrcode-generator). „QR Code“ ist eine eingetragene Marke von DENSO WAVE INCORPORATED.
- Spracherkennung: im Browser die Web Speech API (de-DE), in der Android-App der System-SpeechRecognizer; Aufnahmen bleiben auf dem Gerät und werden nicht hochgeladen.
