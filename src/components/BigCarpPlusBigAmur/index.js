import React, { useEffect, useState } from "react";

function BigCarpPlusBigAmur({ data, titleName = "Команда", title = "Big Короп + Big Амур" }) {
    let [newData, setNewData] = useState([])

    useEffect(() => {
        let sortData = [...data].map(el => {
            let onlyAmur = el.fullTotalArr.filter(fish => fish.type === "Амур")
            let onlyCarp = el.fullTotalArr.filter(carp => carp.type === "Короп")

            let bigCarp = onlyCarp.length ? onlyCarp.sort((a, b) => b.weight - a.weight)[0].weight : 0
            let bigAmur = onlyAmur.length ? onlyAmur.sort((a, b) => b.weight - a.weight)[0].weight : 0

            return {
                sector: el.sector,
                name: el.name,
                bigCarp: bigCarp,
                bigAmur: bigAmur,
                big: (bigCarp + bigAmur).toFixed(2)
            }
        }).sort((a, b) => b.big - a.big)

        setNewData(sortData)
    }, [data])

    return (
        <>
            <h2>{title}</h2>
            <div className="table-wrap">
                <table className="custom-table custom-table-big-car-amur">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>{titleName}</th>
                            <th>Сектор</th>
                            <th>Big короп</th>
                            <th>Big амур</th>
                            <th>Загальна вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newData.map((el, index) => {
                            return (
                                <tr key={el.name}>
                                    <td className="normal-weight">{index + 1}</td>
                                    <td className="align-left normal-weight">
                                        <span>{el.name}</span>
                                    </td>
                                    <td className="normal-weight">{el.sector}</td>
                                    <td>{el.bigCarp}</td>
                                    <td>{el.bigAmur}</td>
                                    <td>{el.big}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default BigCarpPlusBigAmur;
