import React, { useEffect, useState } from "react";

function AdditionalInformation({ data }) {
    let [newData, setNewData] = useState([])

    useEffect(() => {
        let allFish = []

        data.forEach(el => {
            el.fullTotalArr.forEach(fish => {
                allFish.push(fish)
            })
        })

        let onlyAmur = [...allFish].filter(el => el.type === "Амур").sort((a, b) => b.weight - a.weight)
        let onlyCarp = [...allFish].filter(el => el.type === "Короп").sort((a, b) => b.weight - a.weight)
        let fishWeightLess5 = [...allFish].filter(el => el.weight < 5)
        let fishWeightFrom5To10 = [...allFish].filter(el => el.weight >= 5 && el.weight < 10)
        let fishWeightFrom10To15 = [...allFish].filter(el => el.weight >= 10 && el.weight < 15)
        let fishWeightFrom15To18 = [...allFish].filter(el => el.weight >= 15 && el.weight < 18)
        let fishWeightFrom18To20 = [...allFish].filter(el => el.weight >= 18 && el.weight < 20)
        let fishWeightFrom20To25 = [...allFish].filter(el => el.weight >= 20 && el.weight < 25)
        let fishWeightMore25 = [...allFish].filter(el => el.weight >= 25)
        let totalWeight = [...allFish].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
        let totalWeightAmur = [...onlyAmur].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
        let totalWeightCarp = [...onlyCarp].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);

        let additionalData = {
            total: allFish.length,
            amur: onlyAmur.length,
            carp: onlyCarp.length,
            fishWeightLess5: fishWeightLess5.length,
            fishWeightFrom5To10: fishWeightFrom5To10.length,
            fishWeightFrom10To15: fishWeightFrom10To15.length,
            fishWeightFrom15To18: fishWeightFrom15To18.length,
            fishWeightFrom18To20: fishWeightFrom18To20.length,
            fishWeightFrom20To25: fishWeightFrom20To25.length,
            fishWeightMore25: fishWeightMore25.length,
            totalWeight: totalWeight ? totalWeight.toFixed(2) : '-',
            averageWeight: allFish.length ? (totalWeight / allFish.length).toFixed(2) : '-',
            averageWeightAmur: onlyAmur.length ? (totalWeightAmur / onlyAmur.length).toFixed(2) : '-',
            averageWeightCarp: onlyCarp.length ? (totalWeightCarp / onlyCarp.length).toFixed(2) : '-'
        }

        setNewData(additionalData)
    }, [data])

    return (
        <>
            <h2>Додаткова інформація</h2>
            <div className="table-wrap">
                <table className="custom-table custom-table-additional-info">
                    <tbody>
                        <tr>
                            <td className="normal-weight">Загальна кількість риб (шт)</td>
                            <td>{newData.total}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Кількість коропів (шт)</td>
                            <td>{newData.carp}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Кількість амурів (шт)</td>
                            <td>{newData.amur}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Менше 5 кг (шт)</td>
                            <td>{newData.fishWeightLess5}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Від 5 до 10 кг (шт)</td>
                            <td>{newData.fishWeightFrom5To10}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Від 10 до 15 кг (шт)</td>
                            <td>{newData.fishWeightFrom10To15}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Від 15 до 18 кг (шт)</td>
                            <td>{newData.fishWeightFrom15To18}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Від 18 до 20 кг (шт)</td>
                            <td>{newData.fishWeightFrom18To20}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Від 20 до 25 кг (шт)</td>
                            <td>{newData.fishWeightFrom20To25}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Більше 25 кг (шт)</td>
                            <td>{newData.fishWeightMore25}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Загальна вага (кг)</td>
                            <td>{newData.totalWeight}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Середня вага (кг)</td>
                            <td>{newData.averageWeight}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Середня вага коропа (кг)</td>
                            <td>{newData.averageWeightCarp}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">Середня вага амура (кг)</td>
                            <td>{newData.averageWeightAmur}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default AdditionalInformation;
