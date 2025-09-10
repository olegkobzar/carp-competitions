import React, { useEffect, useState } from "react";
import "./style.scss";

function TopNFishesWithSelectTable({ data }) {
    const [newData, setNewData] = useState([])
    const [numberOfFishesArr, setNumberOfFishesArr] = useState([])
    const [inputValue, setInputValue] = useState(5)

    useEffect(() => {
        const dataWithSortedWeight = data.map(el => {
            const fullTotalArrSorted = el.fullTotalArr.sort((a, b) => b.weight - a.weight).slice(0, inputValue)
            const fullTopWeightFishes = fullTotalArrSorted.reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);

            return {
                ...el,
                fullTotalArrSorted: fullTotalArrSorted,
                fullTopWeightFishes: fullTopWeightFishes.toFixed(2)
            }
        })

        let sortDataNFish = [...dataWithSortedWeight].sort((a, b) => b.fullTopWeightFishes - a.fullTopWeightFishes);

        setNewData(sortDataNFish)
        setNumberOfFishesArr(createArray(inputValue))
    }, [data, inputValue])

    function createArray(number) {
        let array = [];

        for (let i = 1; i <= number; i++) {
            array.push(i);
        }

        return array;
    }

    const onInputChange = (e) => {
        let value = e.target.value

        setInputValue(value)
    }

    const optionsArr = createArray(20)

    return (
        <>
            <h2 className="heading-with-input">
                Вага
                <select value={inputValue} onChange={onInputChange}>
                    {optionsArr.map(el => {
                        return (
                            <option value={el}>{el}</option>
                        )
                    })}
                </select>
                великих риб
            </h2>
            <div className="table-wrap">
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
                                            <td key={number} className={el.fullTotalArrSorted[number - 1] && el.fullTotalArrSorted[number - 1].type === "Амур" ? "cell-amur" : ""}>
                                                {el.fullTotalArrSorted[number - 1] ? el.fullTotalArrSorted[number - 1].weight : ''}
                                            </td>
                                        )
                                    })}
                                    <td>{el.fullTopWeightFishes}</td>
                                    <td>{(el.fullTopWeightFishes / (el.fullTotalArrSorted.length || 1)).toFixed(2)}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default TopNFishesWithSelectTable;
