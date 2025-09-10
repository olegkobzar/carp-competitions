import React, { useEffect, useState } from "react";

function BigFishTable({ data, numberOfDays = 4, titleName = "Команда" }) {
    let [newData, setNewData] = useState([])
    const [bigFish, setBigFish] = useState({})

    useEffect(() => {
        let arr = []

        let filtedDataFirstDay = [...data].filter(el => el.firstDayBigFish.length > 0)
        let filtedDataSecondDay = [...data].filter(el => el.secondDayBigFish.length > 0)
        let filtedDataThirdDay = [...data].filter(el => el.thirdDayBigFish.length > 0)
        let filtedDataFourthDay = [...data].filter(el => el.fourthDayBigFish && el.fourthDayBigFish.length > 0) || []
        let filtedDataFivehDay = [...data].filter(el => el.fifthDayBigFish && el.fifthDayBigFish.length > 0) || []

        let bigFishFirst = [...filtedDataFirstDay].sort((a, b) => b.firstDayBigFish[0].weight - a.firstDayBigFish[0].weight)
        let bigFishSecond = [...filtedDataSecondDay].sort((a, b) => (b.secondDayBigFish[0] && b.secondDayBigFish[0].weight && a.secondDayBigFish[0] && a.secondDayBigFish[0].weight) && b.secondDayBigFish[0].weight - a.secondDayBigFish[0].weight)
        let bigFishThird = [...filtedDataThirdDay].sort((a, b) => (b.thirdDayBigFish[0] && b.thirdDayBigFish[0].weight && a.thirdDayBigFish[0] && a.thirdDayBigFish[0].weight) && b.thirdDayBigFish[0].weight - a.thirdDayBigFish[0].weight)
        let bigFishFourth = [...filtedDataFourthDay].sort((a, b) => (b.fourthDayBigFish[0] && b.fourthDayBigFish[0].weight && a.fourthDayBigFish[0] && a.fourthDayBigFish[0].weight) && b.fourthDayBigFish[0].weight - a.fourthDayBigFish[0].weight)
        let bigFishFive = [...filtedDataFivehDay].sort((a, b) => (b.fifthDayBigFish[0] && b.fifthDayBigFish[0].weight && a.fifthDayBigFish[0] && a.fifthDayBigFish[0].weight) && b.fifthDayBigFish[0].weight - a.fifthDayBigFish[0].weight)

        if (bigFishFirst.length) {
            arr.push({
                bigFish: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].firstDayBigFish[0].weight : '-',
                type: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].type ? bigFishFirst[0].firstDayBigFish[0].type : '-',
                sector: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].sector : '-',
                name: bigFishFirst[0] && bigFishFirst[0].firstDayBigFish[0] && bigFishFirst[0].firstDayBigFish[0].weight ? bigFishFirst[0].name : '-'
            })
        }

        if (bigFishSecond.length) {
            arr.push({
                bigFish: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].secondDayBigFish[0].weight : '-',
                type: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].type ? bigFishSecond[0].secondDayBigFish[0].type : '-',
                sector: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].sector : '-',
                name: bigFishSecond[0] && bigFishSecond[0].secondDayBigFish[0] && bigFishSecond[0].secondDayBigFish[0].weight ? bigFishSecond[0].name : '-'
            })
        }

        if (bigFishThird.length) {
            arr.push({
                bigFish: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].thirdDayBigFish[0].weight : '-',
                type: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].type ? bigFishThird[0].thirdDayBigFish[0].type : '-',
                sector: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].sector : '-',
                name: bigFishThird[0] && bigFishThird[0].thirdDayBigFish[0] && bigFishThird[0].thirdDayBigFish[0].weight ? bigFishThird[0].name : '-'
            })
        }

        if (bigFishFourth.length) {
            arr.push({
                bigFish: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].fourthDayBigFish[0].weight : '-',
                type: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].type ? bigFishFourth[0].fourthDayBigFish[0].type : '-',
                sector: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].sector : '-',
                name: bigFishFourth[0] && bigFishFourth[0].fourthDayBigFish[0] && bigFishFourth[0].fourthDayBigFish[0].weight ? bigFishFourth[0].name : '-'
            })
        }

        if (bigFishFive.length) {
            arr.push({
                bigFish: bigFishFive[0] && bigFishFive[0].fifthDayBigFish[0] && bigFishFive[0].fifthDayBigFish[0].weight ? bigFishFive[0].fifthDayBigFish[0].weight : '-',
                type: bigFishFive[0] && bigFishFive[0].fifthDayBigFish[0] && bigFishFive[0].fifthDayBigFish[0].type ? bigFishFive[0].fifthDayBigFish[0].type : '-',
                sector: bigFishFive[0] && bigFishFive[0].fifthDayBigFish[0] && bigFishFive[0].fifthDayBigFish[0].weight ? bigFishFive[0].sector : '-',
                name: bigFishFive[0] && bigFishFive[0].fifthDayBigFish[0] && bigFishFive[0].fifthDayBigFish[0].weight ? bigFishFive[0].name : '-'
            })
        }

        let sortBigFish = [...arr].sort((a, b) => b.bigFish - a.bigFish)

        setBigFish(sortBigFish[0])
        setNewData(arr)
    }, [data])

    return (
        <>
            <h2>Big Fish доби</h2>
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
                            <td className="normal-weight align-left">{newData.length && newData[0] && newData[0].name ? newData[0].name : ''}</td>
                            <td className="normal-weight">{newData.length && newData[0] && newData[0].sector ? newData[0].sector : ''}</td>
                            <td>{newData.length && newData[0] && newData[0].type ? newData[0].type : ''}</td>
                            <td>{newData.length && newData[0] && newData[0].bigFish ? newData[0].bigFish : ''}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">2</td>
                            <td className="normal-weight align-left">{newData.length && newData[1] && newData[1].name ? newData[1].name : ''}</td>
                            <td className="normal-weight">{newData.length && newData[1] && newData[1].sector ? newData[1].sector : ''}</td>
                            <td>{newData.length && newData[1] && newData[1].type ? newData[1].type : ''}</td>
                            <td>{newData.length && newData[1] && newData[1].bigFish ? newData[1].bigFish : ''}</td>
                        </tr>
                        <tr>
                            <td className="normal-weight">3</td>
                            <td className="normal-weight align-left">{newData.length && newData[2] && newData[2].name ? newData[2].name : ''}</td>
                            <td className="normal-weight">{newData.length && newData[2] && newData[2].sector ? newData[2].sector : ''}</td>
                            <td>{newData.length && newData[2] && newData[2].type ? newData[2].type : ''}</td>
                            <td>{newData.length && newData[2] && newData[2].bigFish ? newData[2].bigFish : ''}</td>
                        </tr>
                        {numberOfDays >= 4 && (
                            <tr>
                                <td className="normal-weight">4</td>
                                <td className="normal-weight align-left">{newData.length && newData[3] && newData[3].name ? newData[3].name : ''}</td>
                                <td className="normal-weight">{newData.length && newData[3] && newData[3].sector ? newData[3].sector : ''}</td>
                                <td>{newData.length && newData[3] && newData[3].type ? newData[3].type : ''}</td>
                                <td>{newData.length && newData[3] && newData[3].bigFish ? newData[3].bigFish : ''}</td>
                            </tr>
                        )}
                        {numberOfDays >= 5 && (
                            <tr>
                                <td className="normal-weight">5</td>
                                <td className="normal-weight align-left">{newData.length && newData[4] && newData[4].name ? newData[4].name : ''}</td>
                                <td className="normal-weight">{newData.length && newData[4] && newData[4].sector ? newData[4].sector : ''}</td>
                                <td>{newData.length && newData[4] && newData[4].type ? newData[4].type : ''}</td>
                                <td>{newData.length && newData[4] && newData[4].bigFish ? newData[4].bigFish : ''}</td>
                            </tr>
                        )}
                        <tr className="total-row">
                            <td>Big fish</td>
                            <td className="align-left">{bigFish && Object.keys(bigFish).length ? bigFish.name : ''}</td>
                            <td>{bigFish && Object.keys(bigFish).length ? bigFish.sector : ''}</td>
                            <td>{bigFish && Object.keys(bigFish).length ? bigFish.type : ''}</td>
                            <td>{bigFish && Object.keys(bigFish).length ? bigFish.bigFish : ''}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default BigFishTable;
