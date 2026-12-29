MY 3D AQUARIUM

What's included:
- index.html: game page
- style.css: interface and colour palette styling
- game.js: 3D aquarium, creatures, movement, bubbles and controls (Three.js)
- server.py: Python web server
- creatures.lua: Lua creature catalogue/configuration for Lua-capable tools or a future port

RUN IT
1. Put all five files in the same folder.
2. Make sure Python 3 is installed.
3. Open a terminal in this folder and run:
       python server.py
4. Open this address in Chrome:
       http://localhost:8000

IMPORTANT
The 3D graphics use Three.js from a CDN, so the browser needs an internet connection.
The Python server hosts the game files. The Lua file is included as a separate
creature catalogue; standard browsers do not execute Lua directly, so the current
browser game uses JavaScript for live gameplay.
