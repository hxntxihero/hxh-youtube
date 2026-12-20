@echo off
rem Serves this folder on 127.0.0.1 so Stylus can install hxh-youtube.user.css with Live reload.
rem Keep this window open while you work; close it to stop the server.
cd /d "%~dp0"
set URL=http://127.0.0.1:8787/hxh-youtube.user.css
echo Serving hxh for YouTube at %URL%
echo Close this window to stop.
start "" /b powershell -NoProfile -Command "Start-Sleep 2; Start-Process '%URL%'"
py -m http.server 8787 --bind 127.0.0.1
