import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import RegistrationForm from '../../components/RegistrationForm';
import Loader from "../../components/Loader";
import BackLink from '../../components/BackLink';

import './style.scss';

function Rules({ sheetDb }) {
    const { recordIdParams } = useParams();
    const [data, setData] = useState('')
    const [loading, setLoading] = useState(true)

    async function getData() {
        setLoading(true)
        const sheetData = await sheetDb.getSheetRows({ sheetName: "Data" })
        const filteredData = [...sheetData].filter(el => el["Ключ від Google таблиці"] === recordIdParams)[0]

        setData(filteredData)
        setLoading(false)
    }

    useEffect(() => {
        getData();

        // eslint-disable-next-line
    }, [])

    return (
        <div className="container">
            {loading ? (
                <Loader text="Завантаження регламенту..." />
            ) : (
                <div className="rules-content">
                    <BackLink link="/" text="Повернутись до списку змагань" />
                    <div dangerouslySetInnerHTML={{ __html: data[["Регламент"]] }}></div>
                    <RegistrationForm googleKey={recordIdParams} />
                </div>
            )}
        </div>
    )
}

export default Rules;
