import React, { useEffect, useState } from "react";

function TotalZoneTable({ data, numberOfDays = 4, titleName = "Команда", showMedals }) {
    let [newData, setNewData] = useState([])
    let [totalData, setTotalData] = useState({})

    const [dataZoneA, setDataZoneA] = useState([])
    const [dataZoneB, setDataZoneB] = useState([])

    const [totalDataZoneA, setTotalDataZoneA] = useState({})
    const [totalDataZoneB, setTotalDataZoneB] = useState({})

    const [resultData, setResultData] = useState([])

    useEffect(() => {
        let filteredDataZoneA = [...data].filter(el => el.zone === "A")
        let filteredDataZoneB = [...data].filter(el => el.zone === "B")

        let filteredDataZoneAWeight = [...filteredDataZoneA].sort((a, b) => b.fullTotalWeight - a.fullTotalWeight)
        let filteredDataZoneBWeight = [...filteredDataZoneB].sort((a, b) => b.fullTotalWeight - a.fullTotalWeight)
        let filteredDataAll = [...data].sort((a, b) => b.fullTotalWeight - a.fullTotalWeight)

        setDataZoneA(filteredDataZoneAWeight)
        setDataZoneB(filteredDataZoneBWeight)

        function getZoneData(data) {
            let allFishFirstDay = []
            let allFishSecondDay = []
            let allFishThirdDay = []
            let allFishFourthDay = []

            data.forEach(el => el.firstDayTotalArr.forEach(fish => allFishFirstDay.push(fish)))
            data.forEach(el => el.secondDayTotalArr.forEach(fish => allFishSecondDay.push(fish)))
            data.forEach(el => el.thirdDayTotalArr.forEach(fish => allFishThirdDay.push(fish)))
            data.forEach(el => el.fourthDayTotalArr && el.fourthDayTotalArr.forEach(fish => allFishFourthDay.push(fish)))

            let totalWeightFirstDay = [...allFishFirstDay].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
            let totalWeightSecondDay = [...allFishSecondDay].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
            let totalWeightThirdDay = [...allFishThirdDay].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
            let totalWeightFourthDay = [...allFishFourthDay].reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);

            let allFish = allFishFirstDay.length + allFishSecondDay.length + allFishThirdDay.length + allFishFourthDay.length;
            let totalWeight = totalWeightFirstDay + totalWeightSecondDay + totalWeightThirdDay + totalWeightFourthDay;

            let additionalData = {
                allFishFirstDay: allFishFirstDay.length,
                totalWeightFirstDay: totalWeightFirstDay.toFixed(2),
                allFishSecondDay: allFishSecondDay.length,
                totalWeightSecondDay: totalWeightSecondDay.toFixed(2),
                allFishThirdDay: allFishThirdDay.length,
                totalWeightThirdDay: totalWeightThirdDay.toFixed(2),
                allFishFourthDay: allFishFourthDay.length,
                totalWeightFourthDay: totalWeightFourthDay.toFixed(2),
                allFish: allFish,
                totalWeight: totalWeight.toFixed(2),
                averageWeight: allFish ? (totalWeight / allFish).toFixed(2) : '-'
            }

            return additionalData
        }

        let totalDataZoneA = getZoneData(filteredDataZoneA)
        let totalDataZoneB = getZoneData(filteredDataZoneB)
        let totalDataAll = getZoneData(data)

        setTotalDataZoneA(totalDataZoneA)
        setTotalDataZoneB(totalDataZoneB)
        setTotalData(totalDataAll)
        setNewData(filteredDataAll)

        let testArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

        let res = []

        let i = filteredDataZoneAWeight.length > filteredDataZoneBWeight.length ? filteredDataZoneAWeight.length : filteredDataZoneBWeight.length

        testArr.forEach((el, index) => {
            if (index < i) {
                if (Number(filteredDataZoneAWeight[index] ? filteredDataZoneAWeight[index].fullTotalWeight : 0) > Number(filteredDataZoneBWeight[index] ? filteredDataZoneBWeight[index].fullTotalWeight : 0)) {
                    res.push(filteredDataZoneAWeight[index])
                    res.push(filteredDataZoneBWeight[index])
                } else {
                    res.push(filteredDataZoneBWeight[index])
                    res.push(filteredDataZoneAWeight[index])
                }
            }
        })

        setResultData(res.filter(el => el != undefined))
    }, [data])

    return (
        <>
            <h2>Підсумкова таблиця</h2>
            <div className={`table-wrap ${showMedals ? 'table-with-medals' : ''}`}>
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th rowSpan="2">#</th>
                            <th rowSpan="2">
                                <span>{titleName}</span>
                            </th>
                            <th rowSpan="2">Сектор, зона</th>
                            <th colSpan="2">1 доба</th>
                            <th colSpan="2">2 доба</th>
                            {numberOfDays >= 3 && (
                                <th colSpan="2">3 доба</th>
                            )}
                            {numberOfDays >= 4 && (
                                <th colSpan="2">4 доба</th>
                            )}
                            <th colSpan="3">Підсумок</th>
                        </tr>
                        <tr>
                            <th>К-ть риб</th>
                            <th>Загальна вага</th>
                            <th>К-ть риб</th>
                            <th>Загальна вага</th>
                            {numberOfDays >= 3 && (
                                <>
                                    <th>К-ть риб</th>
                                    <th>Загальна вага</th>
                                </>
                            )}
                            {numberOfDays >= 4 && (
                                <>
                                    <th>К-ть риб</th>
                                    <th>Загальна вага</th>
                                </>
                            )}
                            <th>Загальна к-ть риб</th>
                            <th>Загальна вага</th>
                            <th>Середня вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resultData.map((el, index) => {
                            return (
                                <tr key={el.name}>
                                    <td className="normal-weight">
                                        <div className="medal-icon">{index + 1}</div>
                                    </td>
                                    <td className="align-left normal-weight">
                                        <span>{el.name}</span>
                                    </td>
                                    <td className="normal-weight">{el.sector} {el.zone}</td>
                                    <td>{el.firstDaySize}</td>
                                    <td>{el.firstDayTotalWeight}</td>
                                    <td>{el.secondDaySize}</td>
                                    <td>{el.secondDayTotalWeight}</td>
                                    {numberOfDays >= 3 && (
                                        <>
                                            <td>{el.thirdDaySize}</td>
                                            <td>{el.thirdDayTotalWeight}</td>
                                        </>
                                    )}
                                    {numberOfDays >= 4 && (
                                        <>
                                            <td>{el.fourthDaySize}</td>
                                            <td>{el.fourthDayTotalWeight}</td>
                                        </>
                                    )}
                                    <td>{el.fullSize}</td>
                                    <td>{el.fullTotalWeight}</td>
                                    <td>{el.fullAverageWeight}</td>
                                </tr>
                            )
                        })}
                        <tr className="total-row">
                            <td></td>
                            <td className="align-left">Всього</td>
                            <td>-</td>
                            <td>{totalData.allFishFirstDay}</td>
                            <td>{totalData.totalWeightFirstDay}</td>
                            <td>{totalData.allFishSecondDay}</td>
                            <td>{totalData.totalWeightSecondDay}</td>
                            {numberOfDays >= 3 && (
                                <>
                                    <td>{totalData.allFishThirdDay}</td>
                                    <td>{totalData.totalWeightThirdDay}</td>
                                </>
                            )}
                            {numberOfDays >= 4 && (
                                <>
                                    <td>{totalData.allFishFourthDay}</td>
                                    <td>{totalData.totalWeightFourthDay}</td>
                                </>
                            )}
                            <td>{totalData.allFish}</td>
                            <td>{totalData.totalWeight}</td>
                            <td>{totalData.averageWeight}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2>Загальна вага Зона А</h2>
            <div className="table-wrap">
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th rowSpan="2">#</th>
                            <th rowSpan="2">
                                <span>{titleName}</span>
                            </th>
                            <th rowSpan="2">Сектор</th>
                            <th colSpan="2">1 доба</th>
                            <th colSpan="2">2 доба</th>
                            {numberOfDays >= 3 && (
                                <th colSpan="2">3 доба</th>
                            )}
                            {numberOfDays >= 4 && (
                                <th colSpan="2">4 доба</th>
                            )}
                            <th colSpan="3">Підсумок</th>
                        </tr>
                        <tr>
                            <th>К-ть риб</th>
                            <th>Загальна вага</th>
                            <th>К-ть риб</th>
                            <th>Загальна вага</th>
                            {numberOfDays >= 3 && (
                                <>
                                    <th>К-ть риб</th>
                                    <th>Загальна вага</th>
                                </>
                            )}
                            {numberOfDays >= 4 && (
                                <>
                                    <th>К-ть риб</th>
                                    <th>Загальна вага</th>
                                </>
                            )}
                            <th>Загальна к-ть риб</th>
                            <th>Загальна вага</th>
                            <th>Середня вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dataZoneA.map((el, index) => {
                            return (
                                <tr key={el.name}>
                                    <td className="normal-weight">{index + 1}</td>
                                    <td className="align-left normal-weight">
                                        <span>{el.name}</span>
                                    </td>
                                    <td className="normal-weight">{el.sector}</td>
                                    <td>{el.firstDaySize}</td>
                                    <td>{el.firstDayTotalWeight}</td>
                                    <td>{el.secondDaySize}</td>
                                    <td>{el.secondDayTotalWeight}</td>
                                    {numberOfDays >= 3 && (
                                        <>
                                            <td>{el.thirdDaySize}</td>
                                            <td>{el.thirdDayTotalWeight}</td>
                                        </>
                                    )}
                                    {numberOfDays >= 4 && (
                                        <>
                                            <td>{el.fourthDaySize}</td>
                                            <td>{el.fourthDayTotalWeight}</td>
                                        </>
                                    )}
                                    <td>{el.fullSize}</td>
                                    <td>{el.fullTotalWeight}</td>
                                    <td>{el.fullAverageWeight}</td>
                                </tr>
                            )
                        })}
                        <tr className="total-row">
                            <td></td>
                            <td className="align-left">Всього</td>
                            <td>-</td>
                            <td>{totalDataZoneA.allFishFirstDay}</td>
                            <td>{totalDataZoneA.totalWeightFirstDay}</td>
                            <td>{totalDataZoneA.allFishSecondDay}</td>
                            <td>{totalDataZoneA.totalWeightSecondDay}</td>
                            {numberOfDays >= 3 && (
                                <>
                                    <td>{totalDataZoneA.allFishThirdDay}</td>
                                    <td>{totalDataZoneA.totalWeightThirdDay}</td>
                                </>
                            )}
                            {numberOfDays >= 4 && (
                                <>
                                    <td>{totalDataZoneA.allFishFourthDay}</td>
                                    <td>{totalDataZoneA.totalWeightFourthDay}</td>
                                </>
                            )}
                            <td>{totalDataZoneA.allFish}</td>
                            <td>{totalDataZoneA.totalWeight}</td>
                            <td>{totalDataZoneA.averageWeight}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2>Загальна вага Зона B</h2>
            <div className="table-wrap">
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th rowSpan="2">#</th>
                            <th rowSpan="2">
                                <span>{titleName}</span>
                            </th>
                            <th rowSpan="2">Сектор</th>
                            <th colSpan="2">1 доба</th>
                            <th colSpan="2">2 доба</th>
                            {numberOfDays >= 3 && (
                                <th colSpan="2">3 доба</th>
                            )}
                            {numberOfDays >= 4 && (
                                <th colSpan="2">4 доба</th>
                            )}
                            <th colSpan="3">Підсумок</th>
                        </tr>
                        <tr>
                            <th>К-ть риб</th>
                            <th>Загальна вага</th>
                            <th>К-ть риб</th>
                            <th>Загальна вага</th>
                            {numberOfDays >= 3 && (
                                <>
                                    <th>К-ть риб</th>
                                    <th>Загальна вага</th>
                                </>
                            )}
                            {numberOfDays >= 4 && (
                                <>
                                    <th>К-ть риб</th>
                                    <th>Загальна вага</th>
                                </>
                            )}
                            <th>Загальна к-ть риб</th>
                            <th>Загальна вага</th>
                            <th>Середня вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dataZoneB.map((el, index) => {
                            return (
                                <tr key={el.name}>
                                    <td className="normal-weight">{index + 1}</td>
                                    <td className="align-left normal-weight">
                                        <span>{el.name}</span>
                                    </td>
                                    <td className="normal-weight">{el.sector}</td>
                                    <td>{el.firstDaySize}</td>
                                    <td>{el.firstDayTotalWeight}</td>
                                    <td>{el.secondDaySize}</td>
                                    <td>{el.secondDayTotalWeight}</td>
                                    {numberOfDays >= 3 && (
                                        <>
                                            <td>{el.thirdDaySize}</td>
                                            <td>{el.thirdDayTotalWeight}</td>
                                        </>
                                    )}
                                    {numberOfDays >= 4 && (
                                        <>
                                            <td>{el.fourthDaySize}</td>
                                            <td>{el.fourthDayTotalWeight}</td>
                                        </>
                                    )}
                                    <td>{el.fullSize}</td>
                                    <td>{el.fullTotalWeight}</td>
                                    <td>{el.fullAverageWeight}</td>
                                </tr>
                            )
                        })}
                        <tr className="total-row">
                            <td></td>
                            <td className="align-left">Всього</td>
                            <td>-</td>
                            <td>{totalDataZoneB.allFishFirstDay}</td>
                            <td>{totalDataZoneB.totalWeightFirstDay}</td>
                            <td>{totalDataZoneB.allFishSecondDay}</td>
                            <td>{totalDataZoneB.totalWeightSecondDay}</td>
                            {numberOfDays >= 3 && (
                                <>
                                    <td>{totalDataZoneB.allFishThirdDay}</td>
                                    <td>{totalDataZoneB.totalWeightThirdDay}</td>
                                </>
                            )}
                            {numberOfDays >= 4 && (
                                <>
                                    <td>{totalDataZoneB.allFishFourthDay}</td>
                                    <td>{totalDataZoneB.totalWeightFourthDay}</td>
                                </>
                            )}
                            <td>{totalDataZoneB.allFish}</td>
                            <td>{totalDataZoneB.totalWeight}</td>
                            <td>{totalDataZoneB.averageWeight}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default TotalZoneTable;
