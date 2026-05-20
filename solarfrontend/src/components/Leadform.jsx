import React, { useState } from 'react'
import { postleads } from '../services/api'

function Leadform() {
    const [lead,setlead]=useState({'full_name': '',
        'phone_number': '',
        'email': '',
        'location': '',
        'property_type': 'Residential',
        'estimated_system_size': '',
        'source': 'Website'})

    async function addlead(event){
        event.preventDefault()
        try{

            let res=await postleads(lead)
            alert('lead added successfully')
        }
        catch(error){
            console.log(error)
        }
        
        
    }    
  return (
    <div className='d-flex justify-content-center align-items-center   vh-100'>
        <div className='container border border-3 w-50'>
                <h2 className='text-center mt-2 mb-3'>Add Lead</h2>
                <form onSubmit={addlead}>
                  <div className='mb-3'>
                    <input type='text' required placeholder='Full name' className='form-control' onChange={(event)=>{setlead({...lead,'full_name':event.target.value})}}></input>
                  </div>

                  <div className='mb-3'>
                    <input type='text' required placeholder='Phone number' className='form-control' onChange={(event)=>{setlead({...lead,'phone_number':event.target.value})}}></input>
                  </div>

                  <div className='mb-3'>
                    <input type='text' required placeholder='Email' className='form-control' onChange={(event)=>{setlead({...lead,'email':event.target.value})}}></input>
                  </div>


                  <div className='mb-3'>
                    <input type='text' required placeholder='Location' className='form-control' onChange={(event)=>{setlead({...lead,'location':event.target.value})}}></input>
                  </div>

                  <div className='mb-3'>
                    <select type='text' required className='form-select' onChange={(event)=>{setlead({...lead,'property_type':event.target.value})}}>
                        <option value="Residential">
                                    Residential
                                </option>

                                <option value="Commercial">
                                    Commercial
                                </option>

                                <option value="Industrial">
                                    Industrial
                                </option>
                    </select>
                  </div>

                  <div className='mb-3'>
                    <input type='number' required placeholder='Estimated system size' className='form-control' onChange={(event)=>{setlead({...lead,'estimated_system_size':event.target.value})}}></input>
                  </div>

                  <div className='mb-3'>
                    <select type='text' required className='form-select' onChange={(event)=>{setlead({...lead,'source':event.target.value})}}>
                        <option value="Website">
                                Website
                            </option>

                            <option value="Referral">
                                Referral
                            </option>

                            <option value="Walk-in">
                                Walk-in
                            </option>

                            <option value="Social Media">
                                Social Media
                            </option>
                    </select>
                  </div>

                  <div className='mb-3 d-flex justify-content-center'>
                    <button type='submit' className='btn btn-primary rounded rounded-3'>Submit</button>
                  </div>
                </form>
        </div>        
    </div>
  )
}

export default Leadform