//  import { useEffect, useState } from "react";

// function ContactUsListComp() {
//   const [contactus, setContactus] = useState([]);

//   const [currentPage, setCurrentPage] = useState(1);
//   const recordsPerPage = 5;

//   useEffect(() => {
//     getContactUsList();
//   }, []);

//   const getContactUsList = async () => {
//     try {
//       const response = await fetch("http://localhost:4000/api/contact");
//       const res = await response.json();
//       setContactus(res.data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   // Pagination
//   const indexOfLastRecord = currentPage * recordsPerPage;
//   const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//   const currentRecords = contactus.slice(indexOfFirstRecord, indexOfLastRecord);

//   const totalPages = Math.ceil(contactus.length / recordsPerPage);

//   return (
//     <div className="iner_banner py-5">
//       <div className="container">
//         <div className="card shadow-lg border-0">
//           <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
//             <h3 className="mb-0">Contact Us List</h3>

//             <span className="badge bg-light text-dark">
//               Total : {contactus.length}
//             </span>
//           </div>

//           <div className="card-body">
//             <div className="table-responsive">
//               <table className="table table-hover table-bordered text-center align-middle">
//                 <thead className="table-dark">
//                   <tr>
//                     <th width="80">S.No</th>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>Mobile</th>
//                     <th>Message</th>
//                     <th> Status </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {currentRecords.length > 0 ? (
//                     currentRecords.map((item, index) => (
//                       <tr key={item._id}>
//                         <td>{indexOfFirstRecord + index + 1}</td>

//                         <td>{item.name}</td>

//                         <td>{item.email}</td>

//                         <td>{item.mobile}</td>

//                         <td className="text-start">{item.message}</td>
//                         <td>
//                           {item.status ===1 ?(
//                             <span className="badge bg-warning text-dark px-3 py-2">
//                               Pending
//                             </span>
//                           ):(
//                             <span className="badge bg-success px-3 py-2">
//                               Done
//                             </span>
//                           )}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="5">No Record Found</td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             {/* Pagination */}

//             <div className="d-flex justify-content-between align-items-center mt-3">
//               <p className="mb-0">
//                 Showing {indexOfFirstRecord + 1} -{" "}
//                 {Math.min(indexOfLastRecord, contactus.length)} of{" "}
//                 {contactus.length}
//               </p>

//               <nav>
//                 <ul className="pagination mb-0">
//                   <li
//                     className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
//                   >
//                     <button
//                       className="page-link"
//                       onClick={() => setCurrentPage(currentPage - 1)}
//                     >
//                       Previous
//                     </button>
//                   </li>

//                   {[...Array(totalPages)].map((_, i) => (
//                     <li
//                       key={i}
//                       className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
//                     >
//                       <button
//                         className="page-link"
//                         onClick={() => setCurrentPage(i + 1)}
//                       >
//                         {i + 1}
//                       </button>
//                     </li>
//                   ))}

//                   <li
//                     className={`page-item ${
//                       currentPage === totalPages ? "disabled" : ""
//                     }`}
//                   >
//                     <button
//                       className="page-link"
//                       onClick={() => setCurrentPage(currentPage + 1)}
//                     >
//                       Next
//                     </button>
//                   </li>
//                 </ul>
//               </nav>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ContactUsListComp;

import { useEffect, useState } from "react";

function ContactUsListComp() {
  const [contactus, setContactus] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  useEffect(() => {
    getContactUsList();
  }, []);

  const getContactUsList = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/contact");
      const res = await response.json();
      console.log("GET /api/contact response:", res);

      const records = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res)
        ? res
        : [];

      // Normalize mobile field
      const normalized = records.map((r) => ({
        ...r,
        mobile:
          r.mobile ||
          r.number ||
          r.phone ||
          r.phoneNumber ||
          r.mobile_no ||
          r.contact ||
          r.contactNumber ||
          "",
      }));

      console.log("Normalized records:", normalized);
      setContactus(normalized);

      // If current page becomes invalid after fetching, reset it
      const newTotalPages = Math.ceil(normalized.length / recordsPerPage) || 1;
      if (currentPage > newTotalPages) {
        setCurrentPage(1);
      }
    } catch (error) {
      console.error(error);
      setContactus([]);
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(contactus.length / recordsPerPage);
  const safeTotalPages = totalPages || 1;

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = contactus.slice(indexOfFirstRecord, indexOfLastRecord);

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < safeTotalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="iner_banner py-5">
      <div className="container">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h3 className="mb-0">Contact Us List</h3>

            <span className="badge bg-light text-dark">
              Total : {contactus.length}
            </span>
          </div>

          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover table-bordered text-center align-middle">
                <thead className="table-dark">
                  <tr>
                    <th width="80">S.No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {currentRecords.length > 0 ? (
                    currentRecords.map((item, index) => (
                      <tr key={item._id || `${item.email}-${index}`}>
                        <td>{indexOfFirstRecord + index + 1}</td>
                        <td>{item.name || "-"}</td>
                        <td>{item.email || "-"}</td>
                        <td>{item.mobile || "-"}</td>
                        <td className="text-start">{item.message || "-"}</td>
                        <td>
                          {Number(item.status) === 1 ? (
                            <span className="badge bg-warning text-dark px-3 py-2">
                              Pending
                            </span>
                          ) : (
                            <span className="badge bg-success px-3 py-2">
                              Done
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No Record Found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
              <p className="mb-0">
                {contactus.length > 0
                  ? `Showing ${indexOfFirstRecord + 1} - ${Math.min(
                      indexOfLastRecord,
                      contactus.length
                    )} of ${contactus.length}`
                  : "Showing 0 - 0 of 0"}
              </p>

              {contactus.length > 0 && (
                <nav>
                  <ul className="pagination mb-0">
                    <li
                      className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                    >
                      <button className="page-link" onClick={handlePrev}>
                        Previous
                      </button>
                    </li>

                    {[...Array(totalPages)].map((_, i) => (
                      <li
                        key={i}
                        className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setCurrentPage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      </li>
                    ))}

                    <li
                      className={`page-item ${
                        currentPage === totalPages ? "disabled" : ""
                      }`}
                    >
                      <button className="page-link" onClick={handleNext}>
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUsListComp;