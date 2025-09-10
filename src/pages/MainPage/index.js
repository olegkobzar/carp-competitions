import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import moment from 'moment';
import sheetdb from '../../helpers/sheetdb';

import bgImage from '../../images/bg-image.jpeg'
import Loader from "../../components/Loader";

import './style.scss';

function MainPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dataIsLoading, setDataIsLoading] = useState(false);

    const sheetDb = new sheetdb({ scriptId: "AKfycbxFKIaiGDWDygH1bqU0ojUjUPQDTQRWh-Q6Oys3d8Z1GZJCFz2ikGBLkqmo0oZrZ1Ig" });

    function parseCustomDate(dateString) {
        var parts = dateString.split('.');
        return new Date(parts[2], parts[1] - 1, parts[0]);
    }

    const getLinkText = (start, end) => {
        const startTime = moment(parseCustomDate(start)).valueOf();
        const endTime = moment(parseCustomDate(end)).valueOf();

        const currentTime = moment().valueOf();

        if (startTime > currentTime) {
            return 'Ще не почався'
        } else if (startTime < currentTime && endTime > currentTime) {
            return 'Спостерігати'
        } else {
            return 'Дивитись результати'
        }
    }

    async function getData() {
        setLoading(true)
        const sheetData = await sheetDb.getSheetRows({ sheetName: "Data" })

        function compareDates(a, b) {
            var dateA = parseCustomDate(a["Дата початку змагань"]);
            var dateB = parseCustomDate(b["Дата початку змагань"]);
            return dateA - dateB;
        }

        sheetData.sort(compareDates);

        const tournamentsByYear = {};

        sheetData.forEach(tournament => {
            const year = tournament["Рік"];

            if (!tournamentsByYear[year]) {
                tournamentsByYear[year] = [];
            }

            tournamentsByYear[year].push(tournament);
        });

        setData(tournamentsByYear)

        setLoading(false)
        setDataIsLoading(true)
    }

    useEffect(() => {
        getData();

        // eslint-disable-next-line
    }, [])

    return (
        <div className="main-page">
            <img src={bgImage} alt="" className="main-page__bg-image" />
            {loading ? (
                <Loader text="Завантаження списку..." />
            ) : (
                <div className="container">
                    <div className="main-page__wrap">
                        {dataIsLoading && (
                            <>
                                {Object.keys(data).sort((a, b) => b - a).map(year => {
                                    return (
                                        <div key={year}>
                                            <h1 className="main-page__title">Список змагань {year}</h1>
                                            {data[year].sort((a, b) => a["Дата початку змагань"] - b["Дата початку змагань"]).map(el => {
                                                const newData = {
                                                    start: el["Дата початку змагань"],
                                                    end: el["Дата закінчення змагань"],
                                                    startIntrigue: el["Дата і час початку інтриги"],
                                                    endIntrigue: el["Дата і час закінчення інтриги"],
                                                    name: el["Назва турніру"],
                                                    format: el["Формат турніру"],
                                                    totalFish: el["Кількість риб"],
                                                    duration: el["Тривалість змагань"],
                                                    type: el["Тип змагань"],
                                                    maxTeamsCount: el["Максимальна кількість учасників"]
                                                }
                                                return (
                                                    <div className="main-page__item" key={el["Record ID"]}>
                                                        <div className="main-page__date">
                                                            {el["Дата початку змагань"]} - {el["Дата закінчення змагань"]}
                                                        </div>
                                                        <h2 className="main-page__name">
                                                            {el["Назва турніру"]}
                                                        </h2>
                                                        {el["Регламент"] && (
                                                            <Link to={`/event/rules/${el["Ключ від Google таблиці"]}?data=${JSON.stringify(newData)}`} className="btn-link">
                                                                Регламент та реєстрація
                                                            </Link>
                                                        )}
                                                        <div className="main-page__link">
                                                            <Link to={`/event/${el["Ключ від Google таблиці"]}?data=${JSON.stringify(newData)}`} className={`btn ${getLinkText(el["Дата початку змагань"], el["Дата закінчення змагань"]) === 'Ще не почався' ? 'disabled' : ''}`}>
                                                                {getLinkText(el["Дата початку змагань"], el["Дата закінчення змагань"])}
                                                            </Link>
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )
                                })}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default MainPage;
