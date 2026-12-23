import { mount } from "svelte";
import Seite from "./Seite.svelte";
import "appkern-oberflaeche/stil.css";
import "appkern-oberflaeche/instrumente.css";
import "appkern-oberflaeche/vorlagen-alle-breiten.css";
import "appkern-oberflaeche/instrumente";
import "@fontsource/orbitron/700.css";
import "./stil/radio-marken.css";
import "./stil/vorlagen/grund.css";
import "./stil/vorlagen/hifi.css";
import "./stil/bausteine.css";
import "./stil/einstellungen.css";
import "./stil/ereignisse.css";
import "./stil/weitergeben.css";
import "./stil/schrift.css";
import "./seite.css";

mount(Seite, { target: document.getElementById("app")! });
