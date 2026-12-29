-- Aquarium creature catalogue (Lua).
-- This is a small data/config module for Lua-capable tools or future game ports.
-- The browser game currently uses game.js for its live 3D rendering.

creatures = {
  fish      = { label = "Fish",      swim_speed = 1.10, size = 0.85 },
  shark     = { label = "Shark",     swim_speed = 0.80, size = 1.25 },
  octopus   = { label = "Octopus",   swim_speed = 0.55, size = 0.85 },
  squid     = { label = "Squid",     swim_speed = 0.95, size = 0.85 },
  turtle    = { label = "Turtle",    swim_speed = 0.45, size = 1.05 },
  jellyfish = { label = "Jellyfish", swim_speed = 0.35, size = 0.85 },
  ray       = { label = "Stingray",  swim_speed = 0.70, size = 0.85 },
  seahorse  = { label = "Seahorse",  swim_speed = 0.40, size = 0.85 }
}

function get_creature(name)
  return creatures[name]
end
