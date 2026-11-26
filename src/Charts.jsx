import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import s from './Charts.module.css'
import { Menu } from './components/menu'
import { BarChart2 } from './components/barChart'
import { GPie } from './components/pieChart'
import { GLine } from './components/lineChart'

function Charts() {

    const [show, setShow] = useState("")
    const mapRef = useRef(null)

    useEffect(() => {
        if (show !== "mapa" || !mapRef.current) return

        const position = [51.505, -0.09]
        const map = L.map(mapRef.current, {
            center: position,
            zoom: 13,
            scrollWheelZoom: false,
        })

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map)

        L.marker(position)
            .addTo(map)
            .bindPopup('A pretty CSS3 popup. <br /> Easily customizable.')

        return () => map.remove()
    }, [show])

    return (
        <>
            <Menu />
            <div className={s.wrapCharts}>
                <div className={s.wrapBtns}>
                    <button className={s.btnChart} onClick={() => setShow("barra")}>Gráfico Barra</button>
                    <button className={s.btnChart} onClick={() => setShow("pizza")}>Gráfico Pizza</button>
                    <button className={s.btnChart} onClick={() => setShow("linha")}>Gráfico Linha</button>
                    <button className={s.btnChart} onClick={() => setShow("mapa")}>Mapa</button>
                </div>

                {show === "barra" && <BarChart2/>}
                {show === "pizza" && <GPie/>}
                {show === "linha" && <GLine/>}
                {show === "mapa" && <div ref={mapRef} className={s.map} />}
            </div>
        </>
    )
}

export default Charts