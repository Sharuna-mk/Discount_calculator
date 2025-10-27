import Button from 'react-bootstrap/Button';
import React, { use, useState } from 'react'
import { RiResetLeftFill } from "react-icons/ri";
import './Calculator.css'


function Calculator() {

    const [amount, setAmount] = useState()
    const [distype, setDistype] = useState()
    const [disper, setDisper] = useState()
    const [disamount, setDisamount] = useState()
    const [display, setDisplay] = useState('false')
    const [disval, setDisval] = useState()
    const [save, setSave] = useState()

    const discalculate = () => {
        if (distype == 'amount') {
            setDisamount(Number(amount - disval).toFixed(2))
            setSave(Number(disval).toFixed(2))
            setDisper(Number((disval / amount) * 100).toFixed(2))
        }
        else {
            setDisamount(amount - Number(amount * (disper / 100)).toFixed(2))
            setSave(Number(amount * (disper / 100)).toFixed(2))
        }
        setDisplay('true')

    }


    return (
        <div>

            <div className="container  mt-5 w-75">
                <div className="outer shadow p-5">
                    <div className="row">
                        <div className="col-6">
                            <div className="inner1">
                                <h3 className='mt-5 text-center' style={{ color: "dodgerblue", textDecoration: "underline" }}>Discount Calculator
                                    <img src="https://static.vecteezy.com/system/resources/previews/025/883/898/original/3d-discount-icon-rendered-isolated-on-the-transparent-background-png.png" width={'50px'} alt="" /></h3>
                                <div className="mb-3">
                                    <label htmlFor="" className='fw-bolder mt-3'>Orginal Price</label>
                                    <div className="input-group mt-3">
                                        <span className='input-group-text'>
                                            ₹
                                        </span>
                                        <input value={amount} type="text" placeholder='Enter orginal price' className='border-light w-50 shadow form-control'
                                            onChange={(e) => setAmount(e.target.value)} />

                                    </div>
                                    <p className='mt-2 text-'>enter the original price of the item</p>
                                </div>
                                <label htmlFor="distype" className='fw-bolder mt-3'>Discount type</label>
                                <div>
                                    <select name="distype" id="" className='form-control shadow mt-2' value={distype}
                                        onChange={(e) => setDistype(e.target.value)}>
                                        <option value="percentage">percentage</option>
                                        <option value="amount">amount</option>
                                    </select>
                                </div>


                                <label htmlFor="" className='fw-bolder mt-3'>Discount Value</label>
                                {
                                    distype == "amount" ? <div className="input-group mt-3">
                                        <input value={disval} type="text" placeholder='Enter amount' className='border-light w-50 shadow form-control'
                                            onChange={(e) => setDisval(e.target.value)} />
                                        <span className='input-group-text'>₹</span></div>
                                        : <div className="input-group mt-3">

                                            <input value={disper} type="text" placeholder='Enter percentage' className='border-light w-50 shadow form-control'
                                                onChange={(e) => setDisper(e.target.value)} />
                                            <span className='input-group-text'>%</span></div>
                                }


                                <div className="d-flex flex-wrap mt-5">
                                    <Button variant="outline-primary"
                                        onClick={discalculate}>💰Calculate</Button>
                                    <Button variant="outline-primary" className='ms-4'
                                        onClick={() => {
                                            setDisplay('false');
                                            setAmount('');
                                            setDisval('');
                                            setDisper('')
                                        }}
                                    ><RiResetLeftFill />Reset</Button>

                                </div>
                            </div>
                        </div>
                        <div className="col-6">
                            <img src="https://www.overthetopseo.com/wp-content/uploads/2023/05/giphy-money-calculator.gif" className='shadow border-2' width={'100%'} height={'100%'} alt="" />
                        </div>
                        {
                            display == 'true' ?
                                <div className="inner1 card shadow mt-5 p-3 w-50 text-center" style={{ marginLeft: '23%' }}>
                                    <h4 className='fw-bold'>Discount Result</h4>

                                    <h4 className='text-success fw-bold mt-2'>Sale Price : ₹ {disamount}</h4>
                                    <h4 className='text-danger  fw-bold mt-2'>You Save : ₹ {save}</h4>

                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <h6>original price: </h6>
                                        <h6 className=' fw-bold'>₹ {amount}</h6>

                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <h6>Discount Amount: </h6>
                                        <h6 className='text-danger  fw-bold'>- {save}</h6>

                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <h6>Discount Rate: </h6>
                                        <h6 className='text-primary  fw-bold'> {disper}%</h6>

                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <h6>Final price: </h6>
                                        <h6 className='text-success fw-bold'> ₹ {disamount}</h6>

                                    </div>
                                </div>
                                :null
                        }


                    </div>
                </div>
            </div>
        </div>
    )
}

export default Calculator
