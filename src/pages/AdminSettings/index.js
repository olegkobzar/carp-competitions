import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/Loader";
import BackLink from '../../components/BackLink';

import './style.scss';

function AdminSettings({ sheetDb }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showTable, setShowTable] = useState(true);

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
        setData(sheetData)
        setLoading(false)
    }

    useEffect(() => {
        getData();
        const bool = JSON.parse(localStorage.getItem('showTable'));

        if (bool !== null) {
            setShowTable(bool)
        } else {
            setShowTable(true)
        }

        // eslint-disable-next-line
    }, [])

    const changeMode = () => {
        setShowTable((prev) => !prev);
        localStorage.setItem('showTable', !showTable);
    }

    return (
        <div className="admin-settings">
            {loading ? (
                <Loader text="Завантаження списку..." />
            ) : (
                <>
                    <BackLink link="/" text="Повернутись на головну сторінку" />
                    <div className="admin-settings__create-new">
                        <Link to={`/admin-settings/event/create-new`} className="btn">
                            Створити нову подію
                        </Link>
                        <Link to={`/admin-settings/registration`} className="btn">
                            Дивитись список зареєстрованих учасників
                        </Link>
                        {/* <button className="btn" onClick={changeMode}>
                            {showTable ? 'Показати у вигляді списку' : 'Показати у вигляді таблиці'}
                        </button> */}
                    </div>
                    {showTable ? (
                        <div className="table-wrap">
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                        <td>Назва турніру</td>
                                        <td>Рік</td>
                                        <td>Дата початку змагань</td>
                                        <td>Дата закінчення змагань</td>
                                        <td>Дата і час початку інтриги</td>
                                        <td>Дата і час закінчення інтриги</td>
                                        <td>Тривалість змагань (діб)</td>
                                        <td>Максимальна кількість учасників</td>
                                        <td>Регламент</td>
                                        <td>Формат турніру</td>
                                        <td>Тип змагань</td>
                                        <td>Кількість риб</td>
                                        <td>Ключ від Google таблиці</td>
                                        <td>Посилання на Google таблицю</td>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map(row => {
                                        const newData = {
                                            start: row["Дата початку змагань"],
                                            end: row["Дата закінчення змагань"],
                                            startIntrigue: row["Дата і час початку інтриги"],
                                            endIntrigue: row["Дата і час закінчення інтриги"],
                                            name: row["Назва турніру"],
                                            format: row["Формат турніру"],
                                            totalFish: row["Кількість риб"],
                                            duration: row["Тривалість змагань"],
                                            type: row["Тип змагань"],
                                            maxTeamsCount: row["Максимальна кількість учасників"]
                                        }
                                        return (
                                            <tr key={row["Record ID"]}>
                                                <td>
                                                    <Link to={`/admin-settings/edit/${row["Record ID"]}`} className="btn-link">
                                                        Редагувати
                                                    </Link>
                                                </td>
                                                <td>
                                                    <Link to={`/admin-settings/result/${row["Ключ від Google таблиці"]}?data=${JSON.stringify(newData)}`} className="btn-link">
                                                        Результати
                                                    </Link>
                                                </td>
                                                <td>{row["Назва турніру"]}</td>
                                                <td>{row["Рік"]}</td>
                                                <td>{row["Дата початку змагань"]}</td>
                                                <td>{row["Дата закінчення змагань"]}</td>
                                                <td>{row["Дата і час початку інтриги"]}</td>
                                                <td>{row["Дата і час закінчення інтриги"]}</td>
                                                <td>{row["Тривалість змагань"]}</td>
                                                <td>{row["Максимальна кількість учасників"]}</td>
                                                <td>{row["Регламент"]}</td>
                                                <td>{row["Формат турніру"]}</td>
                                                <td>{row["Тип змагань"]}</td>
                                                <td>{row["Кількість риб"]}</td>
                                                <td>{row["Ключ від Google таблиці"]}</td>
                                                <td>
                                                    <a href={row["Посилання на Google таблицю"]} target="_blank">{row["Посилання на Google таблицю"]}</a>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div>
                            {data.map(row => {
                                return (
                                    <div key={row["Record ID"]} className="admin-settings-list-item">
                                        <div className="admin-settings-list-row">
                                            <Link to={`/admin-settings/edit/${row["Record ID"]}`} className="btn-link">
                                                Редагувати
                                            </Link>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Назва турніру
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Назва турніру"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Рік
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Рік"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Дати змагань
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Дата початку змагань"]} - {row["Дата закінчення змагань"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Дата та час інтриги
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Дата і час початку інтриги"]} - {row["Дата і час закінчення інтриги"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Тривалість змагань
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Тривалість змагань"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Формат турніру
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Формат турніру"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Кількість риб
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Кількість риб"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Тип змагань
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Тип змагань"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Регламент
                                            </div>
                                            <div className="admin-settings-col-value">
                                                ...
                                                {/* {row["Регламент"]} */}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Ключ від Google таблиці
                                            </div>
                                            <div className="admin-settings-col-value">
                                                {row["Ключ від Google таблиці"]}
                                            </div>
                                        </div>
                                        <div className="admin-settings-list-row">
                                            <div className="admin-settings-col-name">
                                                Посилання на Google таблицю
                                            </div>
                                            <div className="admin-settings-col-value">
                                                <a href={row["Посилання на Google таблицю"]} target="_blank">{row["Посилання на Google таблицю"]}</a>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default AdminSettings;
