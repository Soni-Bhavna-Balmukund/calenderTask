import React, { useContext, useEffect, useState } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import { CalenderContext } from '../Context/ClanderContext'

const Calender = () => {
    const { month, detail, fetchMonthDetails ,setDetail} = useContext(CalenderContext)
    const [currentInd, setCurrentInd] = useState(0)

    console.log('detail', detail)

    console.log('month', month)

    useEffect(() => {
        if (month.length > 0) {
            const monthName = month[currentInd]?.month           
            fetchMonthDetails(monthName)
        }
    }, [month, currentInd])
    return (
        <>
            {(month.length <= 0) ? (<p className='display-2'>Loading... please wait</p>) : (


                <Container>
                    <section>
                        <div className='d-flex justify-content-center align-items-center my-4'>
                            <Button onClick={() => setCurrentInd(ind => ind - 1)} disabled={currentInd === 0} className='rounded-4 py-3 px-4 '>previous</Button>
                            {/* <div>{month.map((item, index) => (
                        <>
                            {/* <img src={item?.url} alt="" /> *}
                            <div key={index}>{item?.calendar_banner_text}</div>
                            <div key={index}>{item?.calendar_banner_text}</div>
                        </>
                    ))}</div> */}
                            <div className="display-3 mx-5">{month[currentInd]?.calendar_banner_text}</div>
                            <Button onClick={() => setCurrentInd(ind => ind + 1)} disabled={currentInd === month.length - 1} className='rounded-4 py-3 px-4 '>next</Button>
                        </div>
                    </section>

                            <section >
                            <Row>
                                {detail?.days.map((item, ind) => (
                                    <Col md={3} sm={4} xs={6} key={ind}>

                                        <div className='p-3 position-relative overflow-hidden tex-white'>
                                            <img src={item?.card_image} alt="" style={{ zIndex: '-99', width: '95%', height: '100%', filter: 'blur(1px)' }} className=' img-fluid position-absolute start-0' />
                                            <div style={{ fontSize: '10px', textAlign: 'left' }}>{item?.day_of_the_week} </div>
                                            <div className='fs-1 text-start'>{item?.day_of_the_month}</div>
                                            <div>
                                                <div style={{ fontSize: '14px', fontWeight: 'bold' }} className='my-3'>{item?.card_header}</div>
                                                <div style={{ fontSize: '9px' }}>{item?.card_body}</div>
                                            </div>
                                            <Button className='mt-4'>Shadule Post</Button>
                                        </div>

                                    </Col>
                                ))}
                            </Row>
                    </section>
                        
                </Container>
            )}
        </>
    )
}

export default Calender