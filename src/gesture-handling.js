import * as L from "leaflet"
import { GestureHandling } from "leaflet-gesture-handling"

import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";

module.exports = {
  id: 'gesture-handling',
  appInit: (app, callback) => {
    L.Map.addInitHook("addHandler", "gestureHandling", GestureHandling)

    app.on('map-options', options => {
      options.gestureHandling = true
    })

    callback()
  }
}
