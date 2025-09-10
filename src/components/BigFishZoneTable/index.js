import React, { useEffect, useState } from "react";

function BigFishZoneTable({ data, numberOfDays = 4, titleName = "Команда" }) {
    const [dataZoneA, setDataZoneA] = useState([])
    const [dataZoneB, setDataZoneB] = useState([])

    const [bigFishZoneA, setBigFishZoneA] = useState({})
    const [bigFishZoneB, setBigFishZoneB] = useState({})

    useEffect(() => {
        let filteredDataZoneA = [...data].filter(el => el.zone === "A")
        let filteredDataZoneB = [...data].filter(el => el.zone === "B")

        function setZoneData(data, setDataZoneFunc, setBigFishFunc) {
            let arr = []

            let filtedDataFirstDay = [...data].filter(el => el.firstDayBigFish.length > 0)
            let filtedDataSecondDay = [...data].filter(el => el.secondDayBigFish.length > 0)
            let filtedDataThirdDay = [...data].filter(el => el.thirdDayBigFish.length > 0)
            let filtedDataFourthDay = [...data].filter(el => el.fourthDayBigFish && el.fourthDayBigFish.length > 0) || []

            let bigFishFirst = [...filtedDataFirstDay].sort((a, b) => b.firstDayBigFish[0].weight - a.firstDayBigFish[0].weight)
            let bigFishSecond = [...filtedDataSecondDay].sort((a, b) => (b.secondDayBigFish[0] && b.secondDayBigFish[0].weight && a.secondDayBigFish[0] && a.secondDayBigFish[0].weight) && b.secondDayBigFish[0].weight - a.secondDayBigFish[0].weight)
            let bigFishThird = [...filtedDataThirdDay].sort((a, b) => (b.thirdDayBigFish[0] && b.thirdDayBigFish[0].weight && a.thirdDayBigFish[0] && a.thirdDayBigFish[0].weight) && b.thirdDayBigFish[0].weight - a.thirdDayBigFish[0].weight)
            let bigFishFourth = [...filtedDataFourthDay].sort((a, b) => (b.fourthDayBigFish[0] && b.fourthDayBigFish[0].weight && a.fourthDayBigFish[0] && a.fourthDayBigFish[0].weight) && b.fourthDayBigFish[0].weight - a.fourthDayBigFish[0].weight)

            if (bigFishFirst.length) {
                arr.push({
                    bigFish: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].firstDayBigFish[0].weight : '-',
                    type: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].type ? bigFishFirst[0].firstDayBigFish[0].type : '-',
                    sector: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].sector : '-',
                    zone: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].zone : '-',
                    name: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].name : '-'
                })
            }

            if (bigFishSecond.length) {
                arr.push({
                    bigFish: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].secondDayBigFish[0].weight : '-',
                    type: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].type ? bigFishSecond[0].secondDayBigFish[0].type : '-',
                    sector: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].sector : '-',
                    zone: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].zone : '-',
                    name: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].name : '-'
                })
            }

            if (bigFishThird.length) {
                arr.push({
                    bigFish: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].thirdDayBigFish[0].weight : '-',
                    type: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].type ? bigFishThird[0].thirdDayBigFish[0].type : '-',
                    sector: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].sector : '-',
                    zone: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].zone : '-',
                    name: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].name : '-'
                })
            }

            if (bigFishFourth.length) {
                arr.push({
                    bigFish: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].fourthDayBigFish[0].weight : '-',
                    type: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].type ? bigFishFourth[0].fourthDayBigFish[0].type : '-',
                    sector: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].sector : '-',
                    zone: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].zone : '-',
                    name: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].name : '-'
                })
            }

            let sortBigFish = [...arr].sort((a, b) => b.bigFish - a.bigFish)

            setBigFishFunc(sortBigFish[0])
            setDataZoneFunc(arr)
        }

        setZoneData(filteredDataZoneA, setDataZoneA, setBigFishZoneA)
        setZoneData(filteredDataZoneB, setDataZoneB, setBigFishZoneB)
    }, [data])

    return (
        <>
            <h2>Big Fish доби Зона A</h2>
            <div className="table-wrap">
                <table className="custom-table custom-table-big-fish">
                    <thead>
                        <tr>
                            <th>Доба</th>
                            <th>{titleName}</th>
                            <th>Сектор</th>
                            <th>Вид риби</th>
                            <th>Вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="normal-weight">1</td>
                            <td className="align-left normal-weight">{dataZoneA.length && dataZoneA[0] && dataZoneA[0].name ? dataZoneA[0].name : ''}</td>
                            <td className="normal-weight">{dataZoneA.length && dataZoneA[0] && dataZoneA[0].sector ? dataZoneA[0].sector : ''}</td>
                            <td>{dataZoneA.length && dataZoneA[0] && dataZoneA[0].type ? dataZoneA[0].type : ''}</td>
                            <td>{dataZoneA.length && dataZoneA[0] && dataZoneA[0].bigFish ? dataZoneA[0].bigFish : ''}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">2</td>
                            <td className="align-left normal-weight">{dataZoneA.length && dataZoneA[1] && dataZoneA[1].name ? dataZoneA[1].name : ''}</td>
                            <td className="normal-weight">{dataZoneA.length && dataZoneA[1] && dataZoneA[1].sector ? dataZoneA[1].sector : ''}</td>
                            <td>{dataZoneA.length && dataZoneA[1] && dataZoneA[1].type ? dataZoneA[1].type : ''}</td>
                            <td>{dataZoneA.length && dataZoneA[1] && dataZoneA[1].bigFish ? dataZoneA[1].bigFish : ''}</td>
                        </tr>
                        {numberOfDays >= 3 && (
                            <tr>
                                <td className="normal-weight">3</td>
                                <td className="align-left normal-weight">{dataZoneA.length && dataZoneA[2] && dataZoneA[2].name ? dataZoneA[2].name : ''}</td>
                                <td className="normal-weight">{dataZoneA.length && dataZoneA[2] && dataZoneA[2].sector ? dataZoneA[2].sector : ''}</td>
                                <td>{dataZoneA.length && dataZoneA[2] && dataZoneA[2].type ? dataZoneA[2].type : ''}</td>
                                <td>{dataZoneA.length && dataZoneA[2] && dataZoneA[2].bigFish ? dataZoneA[2].bigFish : ''}</td>
                            </tr>
                        )}
                        {numberOfDays >= 4 && (
                            <tr>
                                <td className="normal-weight">4</td>
                                <td className="align-left normal-weight">{dataZoneA.length && dataZoneA[3] && dataZoneA[3].name ? dataZoneA[3].name : ''}</td>
                                <td className="normal-weight">{dataZoneA.length && dataZoneA[3] && dataZoneA[3].sector ? dataZoneA[3].sector : ''}</td>
                                <td>{dataZoneA.length && dataZoneA[3] && dataZoneA[3].type ? dataZoneA[3].type : ''}</td>
                                <td>{dataZoneA.length && dataZoneA[3] && dataZoneA[3].bigFish ? dataZoneA[3].bigFish : ''}</td>
                            </tr>
                        )}
                        <tr className="total-row">
                            <td>Big fish</td>
                            <td className="align-left">{bigFishZoneA && Object.keys(bigFishZoneA).length ? bigFishZoneA.name : ''}</td>
                            <td>{bigFishZoneA && Object.keys(bigFishZoneA).length ? bigFishZoneA.sector : ''}</td>
                            <td>{bigFishZoneA && Object.keys(bigFishZoneA).length ? bigFishZoneA.type : ''}</td>
                            <td>{bigFishZoneA && Object.keys(bigFishZoneA).length ? bigFishZoneA.bigFish : ''}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2>Big Fish доби Зона B</h2>
            <div className="table-wrap">
                <table className="custom-table custom-table-big-fish">
                    <thead>
                        <tr>
                            <th>Доба</th>
                            <th>{titleName}</th>
                            <th>Сектор</th>
                            <th>Вид риби</th>
                            <th>Вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="normal-weight">1</td>
                            <td className="align-left normal-weight">{dataZoneB.length && dataZoneB[0] && dataZoneB[0].name ? dataZoneB[0].name : ''}</td>
                            <td className="normal-weight">{dataZoneB.length && dataZoneB[0] && dataZoneB[0].sector ? dataZoneB[0].sector : ''}</td>
                            <td>{dataZoneB.length && dataZoneB[0] && dataZoneB[0].type ? dataZoneB[0].type : ''}</td>
                            <td>{dataZoneB.length && dataZoneB[0] && dataZoneB[0].bigFish ? dataZoneB[0].bigFish : ''}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">2</td>
                            <td className="align-left normal-weight">{dataZoneB.length && dataZoneB[1] && dataZoneB[1].name ? dataZoneB[1].name : ''}</td>
                            <td className="normal-weight">{dataZoneB.length && dataZoneB[1] && dataZoneB[1].sector ? dataZoneB[1].sector : ''}</td>
                            <td>{dataZoneB.length && dataZoneB[1] && dataZoneB[1].type ? dataZoneB[1].type : ''}</td>
                            <td>{dataZoneB.length && dataZoneB[1] && dataZoneB[1].bigFish ? dataZoneB[1].bigFish : ''}</td>
                        </tr>
                        {numberOfDays >= 3 && (
                            <tr>
                                <td className="normal-weight">3</td>
                                <td className="align-left normal-weight">{dataZoneB.length && dataZoneB[2] && dataZoneB[2].name ? dataZoneB[2].name : ''}</td>
                                <td className="normal-weight">{dataZoneB.length && dataZoneB[2] && dataZoneB[2].sector ? dataZoneB[2].sector : ''}</td>
                                <td>{dataZoneB.length && dataZoneB[2] && dataZoneB[2].type ? dataZoneB[2].type : ''}</td>
                                <td>{dataZoneB.length && dataZoneB[2] && dataZoneB[2].bigFish ? dataZoneB[2].bigFish : ''}</td>
                            </tr>
                        )}
                        {numberOfDays >= 4 && (
                            <tr>
                                <td className="normal-weight">4</td>
                                <td className="align-left normal-weight">{dataZoneB.length && dataZoneB[3] && dataZoneB[3].name ? dataZoneB[3].name : ''}</td>
                                <td className="normal-weight">{dataZoneB.length && dataZoneB[3] && dataZoneB[3].sector ? dataZoneB[3].sector : ''}</td>
                                <td>{dataZoneB.length && dataZoneB[3] && dataZoneB[3].type ? dataZoneB[3].type : ''}</td>
                                <td>{dataZoneB.length && dataZoneB[3] && dataZoneB[3].bigFish ? dataZoneB[3].bigFish : ''}</td>
                            </tr>
                        )}
                        <tr className="total-row">
                            <td>Big fish</td>
                            <td className="align-left">{bigFishZoneB && Object.keys(bigFishZoneB).length ? bigFishZoneB.name : ''}</td>
                            <td>{bigFishZoneB && Object.keys(bigFishZoneB).length ? bigFishZoneB.sector : ''}</td>
                            <td>{bigFishZoneB && Object.keys(bigFishZoneB).length ? bigFishZoneB.type : ''}</td>
                            <td>{bigFishZoneB && Object.keys(bigFishZoneB).length ? bigFishZoneB.bigFish : ''}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default BigFishZoneTable;
