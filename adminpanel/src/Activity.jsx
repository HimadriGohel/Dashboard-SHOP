import { useEffect, useState } from "react"
import axios from 'axios';
import "./Activity.css"
import { MdDelete } from "react-icons/md";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function Activity() {

  const [activityData , setActivityData] = useState([]);
  const [search , setSearch] = useState("") ;

  const fetchActivity = async () =>{
    try{
      const res = await axios.get("http://localhost:1000/get-All-activity");
      if (res.data && res.data.data) {
        setActivityData(res.data.data);
      } else {
        setActivityData(res.data);
      }
    }catch(err){
       console.log(err)
    }
  };

     useEffect(() =>{
      fetchActivity();
     } , []);

     const filterdata = activityData.filter((item) =>{
      if (!item) return false;
      const searchLower = search.toLowerCase();
      const activityBy = item.activityBy ? item.activityBy.toLowerCase() : "";
      const action = item.action ? item.action.toLowerCase() : "";
      return activityBy.includes(searchLower) || action.includes(searchLower);
     })

     const [page, setPage] = useState(1);
     const rowsPerPage = 5;

     useEffect(() => {
       setPage(1);
     }, [search]);

     const totalPages = Math.ceil(filterdata.length / rowsPerPage);
     const paginatedData = filterdata.slice((page - 1) * rowsPerPage, page * rowsPerPage);

     const deleteActivity = async (id) => {
    try {

      const res = await axios.delete(
        `http://localhost:1000/delete-activity/${id}`
      );

      alert(res.data.message);

      setActivityData((prev) =>
        prev.filter((item) => item._id !== id)
      );

    } catch (err) {
      console.log(err);
      alert("Delete Failed");
    }
  };

  
  return (
    <div className="activity-container">
      <div className="activity-top">
        <div>
          <h2>Activity</h2>
           <span>{activityData.length} total</span>
        </div>

        <div className="activity-filters">
          <input type="text" placeholder="Search Activity..." value={search} onChange={(e) => setSearch(e.target.value)} className="search-input"/>
        </div>
      </div>

      <div className="table-wrapper">

        <table>
          <thead>
            <tr>
              <th>ActivityBy</th>
              <th>Action</th>
              <th>Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((item) =>(

              <tr key={item._id}>
                <td>{item.activityBy}</td>
                <td>{item.action}</td>
                <td>{item.createdAt ? new Date(item.createdAt).toLocaleString() : "N/A"}</td>
                <td><MdDelete onClick={() => deleteActivity(item._id)}
                style={{width: "26px", height:"26px" }}/></td>
              </tr>

            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 0 && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <Stack spacing={2}>
            <Pagination 
              count={totalPages} 
              page={page} 
              onChange={(event, value) => setPage(value)} 
              color="primary" 
              shape="rounded"
              sx={{
                '& .MuiPaginationItem-root': {
                  color: 'var(--text-primary)',
                },
                '& .MuiPaginationItem-root:hover': {
                  backgroundColor: 'var(--sidebar-hover)',
                },
                '& .Mui-selected': {
                  backgroundColor: 'var(--primary-color) !important',
                
                  color: '#fff',
                }
              }}
            />
          </Stack>
        </div>
      )}

    </div>
  )
}
