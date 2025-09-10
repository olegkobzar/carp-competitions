import React, { useState, useEffect } from "react";
import sheetdb from '../../helpers/sheetdb';
import { generateUUID } from '../../helpers/index';

import './style.scss';

function RegistrationForm({ googleKey }) {
    const getQueryParams = () => {
        const queryParams = {};
        const url = window.location.href;
        const urlSearchParams = new URLSearchParams(url.split('?')[1]);
        for (const [key, value] of urlSearchParams.entries()) {
            queryParams[key] = value;
        }
        return queryParams;
    };
    const params = getQueryParams()
    const requestData = JSON.parse(params.data)

    const fields = requestData.type === "Лічка" ? [
        {
            name: "Назва команди",
            placeholder: "Прізвище та імʼя учасника",
            type: "text"
        },
        {
            name: "Мобільний телефон",
            placeholder: "Мобільний телефон",
            type: "number"
        },
        {
            name: "Місто",
            placeholder: "Місто",
            type: "text"
        }
    ] : [
        {
            name: "Назва команди",
            placeholder: "Назва команди",
            type: "text"
        },
        {
            name: "Імʼя капітана",
            placeholder: "Імʼя капітана",
            type: "text"
        },
        {
            name: "Мобільний телефон",
            placeholder: "Мобільний телефон",
            type: "number"
        },
        {
            name: "Місто",
            placeholder: "Місто",
            type: "text"
        }
    ]

    const newObj = {}
    fields.forEach(field => {
        newObj[field.name] = ""
    })

    const sheetDb = new sheetdb({ scriptId: googleKey });

    const [values, setValues] = useState(newObj)
    const [loading, setLoading] = useState(false)
    const [submitState, setSubmitState] = useState(false)
    const [showErrorMessage, setShowErrorMessage] = useState(false)
    const [data, setData] = useState([])
    const [localFields, setLocalFields] = useState([])

    const handleChange = (e) => {
        const newObj = { ...values, [e.target.name]: e.target.value }

        setValues(newObj)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        let valid = false

        if (Object.keys(values).length === 0) {
            setShowErrorMessage(true)
        }

        const fullData = Object.keys(values).map(key => {
            return values[key]
        })

        console.log(values)

        if (fullData.includes('')) {
            valid = false
            setShowErrorMessage(true)
        } else {
            valid = true
            setShowErrorMessage(false)
        }

        if (valid) {
            setLoading(true)
            setSubmitState(true)

            const newData = { ...values, "Record ID": generateUUID() }

            let savePromise = sheetDb.saveRecord({ recordId: newData["Record ID"], data: { ...newData }, sheetName: "Registration" })

            savePromise.then(() => {
                const newList = data
                newList.push(newData)

                setData(newList)

                setLoading(false)
                setSubmitState(false)

                const newObj = {}
                fields.forEach(field => {
                    newObj[field.name] = ""
                })
                setValues(newObj)
            })
        }
    }

    async function getData() {
        const data = await sheetDb.getSheetRows({ sheetName: "Registration" })

        setData(data)
        setLoading(false)
    }

    useState(() => {
        setLocalFields(fields)
    }, [fields])

    useEffect(() => {
        getData();

        // eslint-disable-next-line
    }, [])

    return (
        <>
            <div className="registration-form">
                <h2>Записатися на турнір</h2>
                <form>
                    {localFields && localFields.map(field => {
                        return (
                            <div className="registration-form__row" key={field.name}>
                                <input type={field.type} name={field.name} value={values[field.name]} placeholder={field.placeholder} onChange={handleChange} />
                            </div>
                        )
                    })}
                    <div className="registration-form__row">
                        <button onClick={handleSubmit} className="btn">Зареєструватися</button>
                        {submitState && (
                            <div className="registration-form__loading">
                                Почекайте, йде реєстрація...
                            </div>
                        )}
                        {showErrorMessage && (
                            <div className="registration-form__error-message">
                                Необхідно заповнити всі поля!
                            </div>
                        )}
                    </div>
                </form>
            </div>
            {data.length ? (
                <div className="registration-form__table">
                    <h2>{requestData.type === "Лічка" ? "Список зареєстрованих учасників" : "Список зареєстрованих команд"}</h2>
                    <div className="table-wrap">
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <td>#</td>
                                    {localFields && localFields.map(field => {
                                        return (
                                            <td key={field.name}>
                                                {field.placeholder}
                                            </td>
                                        )
                                    })}
                                </tr>
                            </thead>
                            <tbody>
                                {data.length <= requestData.maxTeamsCount ? (
                                    <>
                                        {data.length && data.map((row, index) => {
                                            return (
                                                <tr key={row["Record ID"]}>
                                                    <td>{index + 1}</td>
                                                    {localFields && localFields.map(field => {
                                                        let str = field.name === "Мобільний телефон" ? `${row[field.name].slice(0, -4)}****` : row[field.name]
                                                        return (
                                                            <td key={field.name}>
                                                                {str}
                                                            </td>
                                                        )
                                                    })}
                                                </tr>
                                            )
                                        })}
                                    </>
                                ) : (
                                    <>
                                        {data.slice(0, requestData.maxTeamsCount).map((row, index) => {
                                            return (
                                                <tr key={row["Record ID"]}>
                                                    <td>{index + 1}</td>
                                                    {localFields && localFields.map(field => {
                                                        let str = field.name === "Мобільний телефон" ? `${row[field.name].slice(0, -4)}****` : row[field.name]
                                                        return (
                                                            <td key={field.name}>
                                                                {str}
                                                            </td>
                                                        )
                                                    })}
                                                </tr>
                                            )
                                        })}
                                        <tr className="row-head">
                                            <td colSpan={5}>Резерв</td>
                                        </tr>
                                        {data.slice(requestData.maxTeamsCount).map((row, index) => {
                                            return (
                                                <tr key={row["Record ID"]}>
                                                    <td>{index + 1}</td>
                                                    {localFields && localFields.map(field => {
                                                        let str = field.name === "Мобільний телефон" ? `${row[field.name].slice(0, -4)}****` : row[field.name]
                                                        return (
                                                            <td key={field.name}>
                                                                {str}
                                                            </td>
                                                        )
                                                    })}
                                                </tr>
                                            )
                                        })}
                                    </>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : ''}
        </>
    )
}

export default RegistrationForm;
