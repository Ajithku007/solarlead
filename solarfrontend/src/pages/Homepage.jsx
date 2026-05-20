import React, { useEffect, useState } from 'react'
import { deletelead, getleads } from '../services/api'

function Homepage() {
    const [leads,setleads]=useState([])
    async function fetchleads(){
        let res=await getleads()
        setleads(res.data)
    }

    async function Deletelead(i){
      let res=await deletelead(i)
      
      console.log(res)
      await fetchleads()
      alert('lead deleted successfully')
    }

    async function updatestatus() {
      let res=await updatelead
    }

    useEffect(()=>{fetchleads()},[])
  return (
    
    <div>
         <div className="container mt-4">

      <h2 className="mb-4">All Leads</h2>

      <table className="table table-striped">

        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {leads.map((lead) => (

            <tr key={lead.id}>
              <td>{lead.full_name}</td>
              <td>{lead.phone_number}</td>
              <td>{lead.location}</td>

              <td>
                 <select
    className="form-select"
    value={lead.status}
  >

    <option value="New Lead">New Lead</option>

    <option value="Contacted">Contacted</option>

    <option value="Site Visit Scheduled">
      Site Visit Scheduled
    </option>

    <option value="Proposal Sent">
      Proposal Sent
    </option>

    <option value="Won">Won</option>

    <option value="Lost">Lost</option>

  </select>
              </td>
              
                <button class=" btn btn-outline-danger" onClick={() => Deletelead(lead.id)} >Delete</button>
              
               
            </tr>

          ))}

        </tbody>

      </table>

    </div>
    </div>
  )
}

export default Homepage