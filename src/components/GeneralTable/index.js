import React, { useEffect, useState } from "react";

function GeneralTable({ data, numberOfFishes = 7, showMedals }) {
    let [newData, setNewData] = useState([])

    useEffect(() => {
        let sortByCount = [...data].sort((a, b) => a.countN - b.countN || a.countTotalWeight - b.countTotalWeight);;

        setNewData(sortByCount)
    }, [data])

    return (
        <>
            <h2>Загальний залік, бали</h2>
            <div className={`table-wrap ${showMedals ? 'table-with-medals' : ''}`}>
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Команда</th>
                            <th>Сектор</th>
                            <th>Загальна вага, бали</th>
                            <th>{numberOfFishes} риб, бали</th>
                            <th>Сума балів</th>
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
                                    <td>{el.countTotalWeight}</td>
                                    <td>{el.countTopNWeight}</td>
                                    <td>{el.countN}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default GeneralTable;
