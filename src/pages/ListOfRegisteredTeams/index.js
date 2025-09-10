import React, { useState, useEffect } from "react";
import sheetdb from '../../helpers/sheetdb';
import Loader from "../../components/Loader";
import BackLink from '../../components/BackLink';

import './style.scss';

async function getRegData(sheetData) {
    const newListFrom2024 = [...sheetData].filter(el => el["Рік"] >= 2024)

    const sheetDataRes = newListFrom2024.map(async (el) => {
        const sheetDb = new sheetdb({ scriptId: el["Ключ від Google таблиці"] });
        const data = await sheetDb.getSheetRows({ sheetName: "Registration" })

        return { ...el, list: data }
    })

    return Promise.all(sheetDataRes);
}

function ListOfRegisteredTeams({ sheetDb }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true)

    async function getData() {
        setLoading(true)
        const sheetData = await sheetDb.getSheetRows({ sheetName: "Data" })

        function compareDates(a, b) {
            var dateA = parseCustomDate(a["Дата початку змагань"]);
            var dateB = parseCustomDate(b["Дата початку змагань"]);
            return dateB - dateA;
        }

        function parseCustomDate(dateString) {
            var parts = dateString.split('.');
            return new Date(parts[2], parts[1] - 1, parts[0]);
        }

        sheetData.sort(compareDates);

        const list = await getRegData(sheetData)

        setData(list)
        setLoading(false)
    }

    useEffect(() => {
        getData();

        // eslint-disable-next-line
    }, [])

    return (
        <div className="container list-of-registered-teams">
            {loading ? (
                <Loader text="Завантаження списку учасників..." />
            ) : (
                <>
                    <BackLink link="/admin-settings" text="Повернутись до списку створених змагань" />
                    {data.length && data.map(el => {
                        console.log(el)
                        return (
                            <div className="list-box" key={el["Record ID"]}>
                                <h2>{`${el["Назва турніру"]} - ${el["Рік"]} (${el["Дата початку змагань"]} - ${el["Дата закінчення змагань"]})`}</h2>
                                <div className="table-wrap">
                                    <table className="custom-table list-box-table">
                                        <thead>
                                            <tr>
                                                <td>#</td>
                                                <td>{el["Тип змагань"] === "Лічка" ? "Прізвище та імʼя учасника" : "Назва команди"}</td>
                                                {el["Тип змагань"] === "Командні" ? <td>Імʼя капітана</td> : null}
                                                <td>Мобільний телефон</td>
                                                <td>Місто</td>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {el.list.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" style={{ backgroundColor: "lightcoral", color: "#fff" }}>Ніхто не зареєструвався</td>
                                                </tr>
                                            ) : null}
                                            {el.list.length <= el["Максимальна кількість учасників"] ? (
                                                <>
                                                    {el.list.map((row, index) => {
                                                        return (
                                                            <tr key={row["Record ID"]}>
                                                                <td>{index + 1}</td>
                                                                <td>{row["Назва команди"]}</td>
                                                                {el["Тип змагань"] === "Командні" ? <td>{row["Імʼя капітана"]}</td> : null}
                                                                <td>{row["Мобільний телефон"]}</td>
                                                                <td>{row["Місто"]}</td>
                                                            </tr>
                                                        )
                                                    })}
                                                </>
                                            ) : (
                                                <>
                                                    {el.list.slice(0, el["Максимальна кількість учасників"]).map((row, index) => {
                                                        return (
                                                            <tr key={row["Record ID"]}>
                                                                <td>{index + 1}</td>
                                                                <td>{row["Назва команди"]}</td>
                                                                {el["Тип змагань"] === "Командні" ? <td>{row["Імʼя капітана"]}</td> : null}
                                                                <td>{row["Мобільний телефон"]}</td>
                                                                <td>{row["Місто"]}</td>
                                                            </tr>
                                                        )
                                                    })}
                                                    <tr className="row-head">
                                                        <td colSpan={5}>Резерв</td>
                                                    </tr>
                                                    {el.list.slice(el["Максимальна кількість учасників"]).map((row, index) => {
                                                        return (
                                                            <tr key={row["Record ID"]}>
                                                                <td>{index + 1}</td>
                                                                <td>{row["Назва команди"]}</td>
                                                                {el["Тип змагань"] === "Командні" ? <td>{row["Імʼя капітана"]}</td> : null}
                                                                <td>{row["Мобільний телефон"]}</td>
                                                                <td>{row["Місто"]}</td>
                                                            </tr>
                                                        )
                                                    })}
                                                </>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )
                    })}
                </>
            )}
        </div>
    )
}

export default ListOfRegisteredTeams;