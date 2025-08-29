import React from 'react'
import {} from '@ant-design/v5-patch-for-react-19'
import { Progress } from 'antd';

const Analytics = ({ allTransaction }) => {
    //create an array of categories
    const categories=['salary','food','movie','project','bills','medical','fees','tax','tips'];
    //total transactions
    const totaltransaction=allTransaction.length;
   
    const totalincometransactions=allTransaction.filter(transaction => transaction.type==='income');
    const totalexpensetransactions=allTransaction.filter(transaction => transaction.type==='expense');
    const totalIncomePercent=(totalincometransactions.length/totaltransaction)*100;
    const totalExpensePercent=(totalexpensetransactions.length/totaltransaction)*100;
    //total turnover
    const totalturnover=allTransaction.reduce((acc,transaction)=>acc+ transaction.amount,0);
    const totalIncomeTurnover=totalincometransactions.reduce((acc,transaction)=>acc+transaction.amount,0);
    const totalExpenseTurnover=totalexpensetransactions.reduce((acc,transaction)=>acc+transaction.amount,0);
    const totalIncomeTurnoverPercent=(totalIncomeTurnover/totalturnover)*100;
    const totaExpenseTurnoverPercent=(totalExpenseTurnover/totalturnover)*100;
  return (
    <>
    <div className='row m-3'>
        <div className='col-md-6'>
   
    <div className="card  mb-3 " style={{maxWidth:25 +"rem" , backgroundColor:"#D9F7FA"}} >
  <div className="card-header">Total Transactions: {totaltransaction}</div>
  <div className="card-body">
    <h5  className='text-success'> Income :{totalincometransactions.length}</h5>
   <h5 className='text-danger'> Expense:{totalexpensetransactions.length}</h5>
   <div>< Progress  type="circle" strokeColor={'green'} className='mx-2' percent={totalIncomePercent.toFixed(0) }/> 
         < Progress  type="circle" strokeColor={'red'} className='mx-4' percent={totalExpensePercent.toFixed(0)}/> 
  </div>
  </div>
  </div> 
  </div>
  
  <div className='col-md-6'>
   
   <div className="card mb-3  " style={{maxWidth:25 +"rem" , backgroundColor: '#D9F7FA'}} >
 <div className="card-header">Total TurnOver: {totaltransaction}</div>
 <div className="card-body">
   <h5  className='text-success'> Income :{totalIncomeTurnover}</h5>
  <h5 className='text-danger'> Expense:{totalExpenseTurnover}</h5>
  <div>< Progress  type="circle" strokeColor={'green'} className='mx-2' percent={totalIncomeTurnoverPercent.toFixed(0) }/> 
        < Progress  type="circle" strokeColor={'red'} className='mx-4' percent={totaExpenseTurnoverPercent.toFixed(0)}/> 
 </div>
 </div>
 </div>
 </div>
 </div>
 <div className='row mt-3'>
    <div className='col-md-4'>
        <h4>CategoryWise Income</h4>
       {categories.map((category)=>{
        const amount= allTransaction
        .filter(
            (transaction)=>transaction.type==='income'&& transaction.category===category

        )
        .reduce((acc,transaction)=>acc+ transaction.amount,0);
        return(
            amount >0 && (
            <div className='card'>
                <div className='card-body'>
                    <h5>{category}</h5>
                    <Progress percent={((amount/totalIncomeTurnover)*100).toFixed(0)}/>
                </div>    
            </div>    
        )
    );
       })}
    </div>
    <div className='col-md-4'>
        <h4>CategoryWise Expense</h4>
       {categories.map((category)=>{
        const amount= allTransaction
        .filter(
            (transaction)=>transaction.type==='expense'&& transaction.category===category

        )
        .reduce((acc,transaction)=>acc+ transaction.amount,0);
        return(
            amount >0 && (
            <div className='card'>
                <div className='card-body'>
                    <h5>{category}</h5>
                    <Progress percent={((amount/totalExpenseTurnover)*100).toFixed(0)}/>
                </div>    
            </div>    
        )
    );
       })}
    </div>
 </div>

    </>
  
  )
}

export default Analytics
