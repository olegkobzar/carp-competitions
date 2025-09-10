import React from 'react';
import Collapse from "../../components/Collapse";
import './style.scss';

function DailyInformation({ data, numberOfDays, type }) {
    return (
        <div className="daily-info">
            <h2>Денна інформація</h2>
            <Collapse title={<div className="daily-info__day">1 Доба</div>}>
                <div className="">
                    {data.sort((a, b) => b.firstDayTotalWeight - a.firstDayTotalWeight).map(el => {
                        return (
                            <div className="daily-info__wrap" key={el.name}>
                                <h4 className="daily-info__name">
                                    {el.name} - <span>{el.sector} сектор {el.zone ? `(Зона ${el.zone})` : ''}</span>
                                </h4>
                                <div className="daily-info__row">
                                    {el.firstDayTotalArr && el.firstDayTotalArr.length ? el.firstDayTotalArr.map((fish, index) => {
                                        return (
                                            <div className={`daily-info__col ${fish.type === "Амур" ? 'daily-info__col-amur' : ''}`} key={index}>
                                                <div className="daily-info__box">{index + 1}</div>
                                                <div className="daily-info__box">{fish.type}</div>
                                                <div className="daily-info__box">{fish.weight}</div>
                                            </div>
                                        )
                                    }) : type === "Командні" ? "Чекають трофей!" : "Чекає трофей!"}
                                    {el.firstDayTotalArr && el.firstDayTotalArr.length > 0 && (
                                        <div className="daily-info__col">
                                            <div className="daily-info__box">Загалом</div>
                                            <div className="daily-info__box">{el.firstDayTotalWeight}</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Collapse>
            <Collapse title={<div className="daily-info__day">2 Доба</div>}>
                <div className="">
                    {data.sort((a, b) => b.secondDayTotalWeight - a.secondDayTotalWeight).map(el => {
                        return (
                            <div className="daily-info__wrap" key={el.name}>
                                <h4 className="daily-info__name">
                                    {el.name} - <span>{el.sector} сектор {el.zone ? `(Зона ${el.zone})` : ''}</span>
                                </h4>
                                <div className="daily-info__row">
                                    {el.secondDayTotalArr && el.secondDayTotalArr.length ? el.secondDayTotalArr.map((fish, index) => {
                                        return (
                                            <div className={`daily-info__col ${fish.type === "Амур" ? 'daily-info__col-amur' : ''}`} key={index}>
                                                <div className="daily-info__box">{index + 1}</div>
                                                <div className="daily-info__box">{fish.type}</div>
                                                <div className="daily-info__box">{fish.weight}</div>
                                            </div>
                                        )
                                    }) : type === "Командні" ? "Чекають трофей!" : "Чекає трофей!"}
                                    {el.secondDayTotalArr && el.secondDayTotalArr.length > 0 && (
                                        <div className="daily-info__col">
                                            <div className="daily-info__box">Загалом</div>
                                            <div className="daily-info__box">{el.secondDayTotalWeight}</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Collapse>
            <Collapse title={<div className="daily-info__day">3 Доба</div>}>
                <div className="">
                    {data.sort((a, b) => b.thirdDayTotalWeight - a.thirdDayTotalWeight).map(el => {
                        return (
                            <div className="daily-info__wrap" key={el.name}>
                                <h4 className="daily-info__name">
                                    {el.name} - <span>{el.sector} сектор {el.zone ? `(Зона ${el.zone})` : ''}</span>
                                </h4>
                                <div className="daily-info__row">
                                    {el.thirdDayTotalArr && el.thirdDayTotalArr.length ? el.thirdDayTotalArr.map((fish, index) => {
                                        return (
                                            <div className={`daily-info__col ${fish.type === "Амур" ? 'daily-info__col-amur' : ''}`} key={index}>
                                                <div className="daily-info__box">{index + 1}</div>
                                                <div className="daily-info__box">{fish.type}</div>
                                                <div className="daily-info__box">{fish.weight}</div>
                                            </div>
                                        )
                                    }) : type === "Командні" ? "Чекають трофей!" : "Чекає трофей!"}
                                    {el.thirdDayTotalArr && el.thirdDayTotalArr.length > 0 && (
                                        <div className="daily-info__col">
                                            <div className="daily-info__box">Загалом</div>
                                            <div className="daily-info__box">{el.thirdDayTotalWeight}</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Collapse>
            {numberOfDays >= 4 && (
                <Collapse title={<div className="daily-info__day">4 Доба</div>}>
                    <div className="">
                        {data.sort((a, b) => b.fourthDayTotalWeight - a.fourthDayTotalWeight).map(el => {
                            return (
                                <div className="daily-info__wrap" key={el.name}>
                                    <h4 className="daily-info__name">
                                        {el.name} - <span>{el.sector} сектор {el.zone ? `(Зона ${el.zone})` : ''}</span>
                                    </h4>
                                    <div className="daily-info__row">
                                        {el.fourthDayTotalArr && el.fourthDayTotalArr.length ? el.fourthDayTotalArr.map((fish, index) => {
                                            return (
                                                <div className={`daily-info__col ${fish.type === "Амур" ? 'daily-info__col-amur' : ''}`} key={index}>
                                                    <div className="daily-info__box">{index + 1}</div>
                                                    <div className="daily-info__box">{fish.type}</div>
                                                    <div className="daily-info__box">{fish.weight}</div>
                                                </div>
                                            )
                                        }) : type === "Командні" ? "Чекають трофей!" : "Чекає трофей!"}
                                        {el.fourthDayTotalArr && el.fourthDayTotalArr.length > 0 && (
                                            <div className="daily-info__col">
                                                <div className="daily-info__box">Загалом</div>
                                                <div className="daily-info__box">{el.fourthDayTotalWeight}</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </Collapse>
            )}
            {numberOfDays >= 5 && (
                <Collapse title={<div className="daily-info__day">5 Доба</div>}>
                    <div className="">
                        {data.sort((a, b) => b.fifthDayTotalWeight - a.fifthDayTotalWeight).map(el => {
                            return (
                                <div className="daily-info__wrap" key={el.name}>
                                    <h4 className="daily-info__name">
                                        {el.name} - <span>{el.sector} сектор {el.zone ? `(Зона ${el.zone})` : ''}</span>
                                    </h4>
                                    <div className="daily-info__row">
                                        {el.fifthDayTotalArr && el.fifthDayTotalArr.length ? el.fifthDayTotalArr.map((fish, index) => {
                                            return (
                                                <div className={`daily-info__col ${fish.type === "Амур" ? 'daily-info__col-amur' : ''}`} key={index}>
                                                    <div className="daily-info__box">{index + 1}</div>
                                                    <div className="daily-info__box">{fish.type}</div>
                                                    <div className="daily-info__box">{fish.weight}</div>
                                                </div>
                                            )
                                        }) : type === "Командні" ? "Чекають трофей!" : "Чекає трофей!"}
                                        {el.fifthDayTotalArr && el.fifthDayTotalArr.length > 0 && (
                                            <div className="daily-info__col">
                                                <div className="daily-info__box">Загалом</div>
                                                <div className="daily-info__box">{el.fifthDayTotalWeight}</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </Collapse>
            )}
        </div>
    )
}

export default DailyInformation;
