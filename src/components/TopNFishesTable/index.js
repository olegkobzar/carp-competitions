import React, { useEffect, useState } from "react";

function TopNFishesTable({ data, numberOfFishes = 5, showMedals }) {
    const [newData, setNewData] = useState([])
    const [numberOfFishesArr, setNumberOfFishesArr] = useState([])

    useEffect(() => {
        let sortDataNFish = [...data].sort((a, b) => b.fullTopNWeight - a.fullTopNWeight);
        setNewData(sortDataNFish)
        setNumberOfFishesArr(createArray(numberOfFishes))
    }, [data])

    function createArray(number) {
        let array = [];

        for (let i = 1; i <= number; i++) {
            array.push(i);
        }

        return array;
    }

    return (
        <>
            <h2>{numberOfFishes} великих риб</h2>
            <div className={`table-wrap ${showMedals ? 'table-with-medals' : ''}`}>
                <table className="custom-table custom-table-top-fishes">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Команда</th>
                            <th>Сектор</th>
                            {numberOfFishesArr.map(number => {
                                return <th key={number}>{number} риба</th>
                            })}
                            <th>Загальна вага</th>
                            <th>Середня вага</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newData.map((el, index) => {
                            return (
                                <tr key={el.name}>
                                    <td className="normal-weight">
                                        <div className="medal-icon">{index + 1}</div>
                                    </td>
                                    <td className="align-left normal-weight">
                                        <span>{el.name}</span>
                                    </td>
                                    <td className="normal-weight">{el.sector}</td>
                                    {numberOfFishesArr.map(number => {
                                        return (
                                            <td key={number} className={el.fullTotalNArr[number - 1] && el.fullTotalNArr[number - 1].type === "Амур" ? "cell-amur" : ""}>
                                                {el.fullTotalNArr[number - 1] ? el.fullTotalNArr[number - 1].weight : ''}
                                            </td>
                                        )
                                    })}
                                    <td>{el.fullTopNWeight}</td>
                                    <td>{(el.fullTopNWeight / (el.fullTotalNArr.length || 1)).toFixed(2)}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default TopNFishesTable;
