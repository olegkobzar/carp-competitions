import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import JoditEditor from 'jodit-react';

import { generateUUID } from '../../helpers/index';
import Loader from "../../components/Loader";
import BackLink from '../../components/BackLink';

import './style.scss';

const baseFormValues = {
    "Назва турніру": "",
    "Рік": "",
    "Дата початку змагань": "",
    "Дата закінчення змагань": "",
    "Дата і час початку інтриги": "",
    "Дата і час закінчення інтриги": "",
    "Формат турніру": "1 таблиця: загальна вага",
    "Кількість риб": 0,
    "Регламент": "",
    "Тривалість змагань": "",
    "Максимальна кількість учасників": "",
    "Ключ від Google таблиці": "",
    "Посилання на Google таблицю": "",
    "Тип змагань": "Командні"
}

function AdminSettingsEvent({ sheetDb }) {
    const { recordIdParams } = useParams();
    const navigate = useNavigate()

    const [formData, setFormData] = useState(baseFormValues)
    const [loading, setLoading] = useState(false)

    const getRowData = async (recordIdParams) => {
        setLoading(true)
        const data = await sheetDb.getRow({ recordId: recordIdParams, sheetName: 'Data' });

        setFormData(data)
        setLoading(false)
    }

    useEffect(() => {
        if (recordIdParams) {
            getRowData(recordIdParams)
        }
    }, [])

    const handleChange = (e) => {
        const newObj = { ...formData, [e.target.name]: e.target.value }

        setFormData(newObj)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)

        const newData = { ...formData }

        if (!Object.keys(newData).includes("Record ID")) {
            newData["Record ID"] = generateUUID()
        }

        let savePromise = sheetDb.saveRecord({ recordId: newData["Record ID"], data: { ...newData }, sheetName: "Data" })

        savePromise.then(() => {
            navigate(`/admin-settings`)
            setLoading(false)
        })
    }

    const editor = useRef(null);

    return (
        <div className="container">
            {loading ? (
                <Loader text="Завантаження даних..." />
            ) : (
                <div className="admin-settings-event">
                    <BackLink link="/admin-settings" text="Повернутись до списку створених змагань" />
                    <form>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Назва турніру</div>
                            <input type="text" placeholder="Назва турніру" name="Назва турніру" value={formData["Назва турніру"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Рік</div>
                            <input type="number" placeholder="Рік" name="Рік" value={formData["Рік"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Дата початку змагань (dd.mm.yyyy)</div>
                            <input type="text" placeholder="Дата початку змагань" name="Дата початку змагань" value={formData["Дата початку змагань"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Дата закінчення змагань (dd.mm.yyyy)</div>
                            <input type="text" placeholder="Дата закінчення змагань" name="Дата закінчення змагань" value={formData["Дата закінчення змагань"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Дата і час початку інтриги (dd.mm.yyyy hh:mm)</div>
                            <input type="text" placeholder="Дата і час початку інтриги" name="Дата і час початку інтриги" value={formData["Дата і час початку інтриги"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Дата і час закінчення інтриги (dd.mm.yyyy hh:mm)</div>
                            <input type="text" placeholder="Дата і час закінчення інтриги" name="Дата і час закінчення інтриги" value={formData["Дата і час закінчення інтриги"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Тривалість змагань (діб)</div>
                            <input type="number" placeholder="Тривалість змагань" name="Тривалість змагань" value={formData["Тривалість змагань"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Максимальна кількість учасників</div>
                            <input type="number" placeholder="Максимальна кількість учасників" name="Максимальна кількість учасників" value={formData["Максимальна кількість учасників"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Ключ від Google таблиці</div>
                            <input type="text" placeholder="Ключ від Google таблиці" name="Ключ від Google таблиці" value={formData["Ключ від Google таблиці"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Посилання на Google таблицю</div>
                            <input type="text" placeholder="Посилання на Google таблицю" name="Посилання на Google таблицю" value={formData["Посилання на Google таблицю"]} onChange={handleChange} />
                        </div>
                        <div className="admin-settings-event__box">
                            <div className="admin-settings-event__label">Тип змагань</div>
                            <div className="admin-settings-event__box-line">
                                <input
                                    type="radio"
                                    name="Тип змагань"
                                    value="Командні"
                                    checked={formData["Тип змагань"] === "Командні"}
                                    onChange={handleChange}
                                />
                                <span>Командні</span>
                            </div>
                            <div className="admin-settings-event__box-line">
                                <input
                                    type="radio"
                                    name="Тип змагань"
                                    value="Лічка"
                                    checked={formData["Тип змагань"] === "Лічка"}
                                    onChange={handleChange}
                                />
                                <span>Лічка</span>
                            </div>
                        </div>
                        <div className="admin-settings-event__box">
                            <div className="admin-settings-event__label">Формат турніру</div>
                            <div className="admin-settings-event__box-line">
                                <input
                                    type="radio"
                                    name="Формат турніру"
                                    value="1 таблиця: загальна вага"
                                    checked={formData["Формат турніру"] === "1 таблиця: загальна вага"}
                                    onChange={handleChange}
                                />
                                <span>1 таблиця: загальна вага</span>
                            </div>
                            <div className="admin-settings-event__box-line">
                                <input
                                    type="radio"
                                    name="Формат турніру"
                                    value="1 таблиця: загальна вага по зонам"
                                    checked={formData["Формат турніру"] === "1 таблиця: загальна вага по зонам"}
                                    onChange={handleChange}
                                />
                                <span>1 таблиця: загальна вага по зонам</span>
                            </div>
                            <div className="admin-settings-event__box-line">
                                <input
                                    type="radio"
                                    name="Формат турніру"
                                    value="1 таблиця: N великих риб"
                                    checked={formData["Формат турніру"] === "1 таблиця: N великих риб"}
                                    onChange={handleChange}
                                />
                                <span>1 таблиця: N великих риб</span>
                            </div>
                            <div className="admin-settings-event__box-line">
                                <input
                                    type="radio"
                                    name="Формат турніру"
                                    value="2 таблиці: загальна вага та N великих риб"
                                    checked={formData["Формат турніру"] === "2 таблиці: загальна вага та N великих риб"}
                                    onChange={handleChange}
                                />
                                <span>2 таблиці: загальна вага та N великих риб</span>
                            </div>
                            <p>Якщо турнір включає в себе таблицю по певній кількості великих риб, то треба ввести кількість риб:</p>
                            <input type="number" name="Кількість риб" min="0" value={formData["Кількість риб"]} onChange={handleChange} className="admin-settings-event__number" />
                        </div>
                        <div className="admin-settings-event__row">
                            <div className="admin-settings-event__label">Регламент</div>
                            <JoditEditor
                                ref={editor}
                                value={formData["Регламент"]}
                                onBlur={newContent => {
                                    const newObj = { ...formData, "Регламент": newContent }
                                    setFormData(newObj)
                                }}
                                onChange={newContent => { }}
                            />
                        </div>
                        <div className="admin-settings-event__row">
                            <button className="btn" onClick={handleSubmit}>Зберегти</button>
                        </div>
                    </form>
                </div>
            )}
        </div>

    )
}

export default AdminSettingsEvent;
