// import { useEffect, useState, useRef } from 'react';
// import { DataTable } from 'primereact/datatable';
// import { Column } from 'primereact/column';
// import { Button } from 'primereact/button';
// import { Toast } from 'primereact/toast';
// // import { GrDocumentLocked } from "react-icons/gr";
// import 'primereact/resources/themes/lara-light-indigo/theme.css';
// import 'primereact/resources/primereact.min.css';
// import 'primeicons/primeicons.css';
// import { getLockedHistory, claimAmount } from '../../api/user-api';
// import Swal from 'sweetalert2';

// const LockedHistory = () => {
//     const [lockedData, setLockedData] = useState([]);
//     const toast = useRef(null);

//     const fetchLockedAmount = async () => {
//         try {
//             console.log('Fetching locked history...');
//             const res = await getLockedHistory();
//             console.log('getLockedHistory response:', res);
//             if (res.success) {
//                 setLockedData(res.data);
//             } else {
//                 setLockedData([]);
//                 toast.current.show({
//                     severity: 'info',
//                     summary: 'No Data',
//                     detail: res.message || 'No locked amount history found',
//                     life: 3000,
//                 });
//             }
//         } catch (error) {
//             console.error('Error fetching locked history:', error);
//             toast.current.show({
//                 severity: 'error',
//                 summary: 'Error',
//                 detail: 'Failed to fetch locked history',
//                 life: 3000,
//             });
//         }
//     };

  
// const handleClaim = async (rowData) => {
//   try {
//     const payload = {
//       historyId: rowData._id
//     };

//     const res = await claimAmount(payload);

//     if (res.success) {
//       Swal.fire({
//         icon: 'success',
//         title: 'Amount Redeemed Successfully!',
//         html: `
//           <p><strong>Redeemed:</strong> ${res.redeemedAmount} AI Credits</p>
//           <p><strong>Wallet Balance:</strong> ${res.mainWalletBalance.toFixed(2)}</p>
//         `,
//         confirmButtonColor: '#22c55e'
//       }).then(() => {
//         window.location.reload(); // ✅ Full reload after OK
//       });
//     } else {
//       Swal.fire({
//         icon: 'warning',
//         title: 'Claim Failed!',
//         text: res.message || 'You are not eligible to claim this amount.',
//         confirmButtonColor: '#f87171'
//       });
//     }
//   } catch (err) {
//     console.error('Error in handleClaim:', err);
//     Swal.fire({
//       icon: 'error',
//       title: 'Something Went Wrong!',
//       text: 'Please try again later.',
//       confirmButtonColor: '#f87171'
//     });
//   }
// };


//     const claimButtonTemplate = (rowData) => {
//         const isUnlocked = rowData?.isUnlocked ?? false;
//         const isClaimed = rowData?.isClaimed ?? false;
//         console.log('claimButtonTemplate rowData:', { id: rowData?._id, isUnlocked, isClaimed });

//         if (!isUnlocked) {
//             return (
//                 <Button
//                     label="Locked"
//                     icon="pi pi-lock"
//                     className="p-button-sm p-button-rounded p-button-danger"
//                     disabled
//                     tooltip="Amount is still locked"
//                     tooltipOptions={{ position: 'top' }}
//                 />
//             );
//         }

//         return (
//             <Button
//                 label={isClaimed ? "Claimed" : "Claim"}
//                 icon="pi pi-check"
//                 className={`p-button-sm p-button-rounded ${isClaimed ? 'p-button-secondary' : 'p-button-success'}`}
//                 disabled={isClaimed}
//                 onClick={() => {
//                     console.log('Claim button clicked for rowData:', rowData);
//                     handleClaim(rowData);
//                 }}
//                 tooltip={isClaimed ? "Already claimed" : "Click to claim"}
//                 tooltipOptions={{ position: 'top' }}
//             />
//         );
//     };

//     useEffect(() => {
//         fetchLockedAmount();
//     }, []);

//     return (
//         <div className="">
//             <Toast ref={toast} />
//             <DataTable
//                 value={lockedData}
//                 paginator
//                 rows={5}
//                 responsiveLayout="scroll"
//                 emptyMessage="No locked amount history found"
//             >
//                 <Column header="S.No" body={(rowData, options) => options.rowIndex + 1} />
                
//                 <Column field="amount" header="AI Credits" />
//                 <Column field="status" header="Status" />
//                 <Column
//                     field="lockedAt"
//                     header="Locked At"
//                     body={(rowData) => new Date(rowData.lockedAt).toLocaleString()}
//                 />
//                 <Column header="Action" body={claimButtonTemplate} />
//             </DataTable>
//         </div>
//     );
// };

// export default LockedHistory;




import { useEffect, useState, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { getLockedHistory, claimAmount } from '../../api/user-api';
import Swal from 'sweetalert2';

const LockedHistory = () => {
    const [lockedData, setLockedData] = useState([]);
    const toast = useRef(null);

    const fetchLockedAmount = async () => {
        try {
            console.log('Fetching locked history...');
            const res = await getLockedHistory();
            console.log('getLockedHistory response:', res);
            if (res.success) {
                setLockedData(res.data);
            } else {
                setLockedData([]);
                toast.current.show({
                    severity: 'info',
                    summary: 'No Data',
                    detail: res.message || 'No locked amount history found',
                    life: 3000,
                });
            }
        } catch (error) {
            console.error('Error fetching locked history:', error);
            toast.current.show({
                severity: 'error',
                summary: 'Error',
                detail: 'Failed to fetch locked history',
                life: 3000,
            });
        }
    };

    const handleClaim = async (rowData) => {
        try {
            const payload = {
                historyId: rowData._id
            };

            const res = await claimAmount(payload);

            if (res.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Amount Redeemed Successfully!',
                    html: `
                        <p><strong>Redeemed:</strong> ${res.redeemedAmount} AI Credits</p>
                        <p><strong>Wallet Balance:</strong> ${res.mainWalletBalance.toFixed(2)}</p>
                    `,
                    confirmButtonColor: '#22c55e'
                }).then(() => {
                    window.location.reload();
                });
            } else {
                Swal.fire({
                    icon: 'warning',
                    title: 'Claim Failed!',
                    text: res.message || 'You are not eligible to claim this amount.',
                    confirmButtonColor: '#f87171'
                });
            }
        } catch (err) {
            console.error('Error in handleClaim:', err);
            Swal.fire({
                icon: 'error',
                title: 'Something Went Wrong!',
                text: 'Please try again later.',
                confirmButtonColor: '#f87171'
            });
        }
    };

    const claimButtonTemplate = (rowData) => {
        const isUnlocked = rowData?.isUnlocked ?? false;
        const isClaimed = rowData?.isClaimed ?? false;
        console.log('claimButtonTemplate rowData:', { id: rowData?._id, isUnlocked, isClaimed });

        if (!isUnlocked) {
            return (
                <Button
                    label="Locked"
                    icon="pi pi-lock"
                    className="text-lg bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-full transition duration-200 disabled:opacity-50"
                    disabled
                    tooltip="Amount is still locked"
                    tooltipOptions={{ position: 'top' }}
                />
            );
        }

        return (
            <Button
                label={isClaimed ? "Claimed" : "Claim"}
                icon="pi pi-check"
                className={`text-lg ${
                    isClaimed
                        ? 'bg-gray-400 hover:bg-gray-500 text-white cursor-not-allowed'
                        : 'bg-green-500 hover:bg-green-600 text-white'
                } font-semibold py-2 px-6 rounded-full transition duration-200 disabled:opacity-50`}
                disabled={isClaimed}
                onClick={() => {
                    console.log('Claim button clicked for rowData:', rowData);
                    handleClaim(rowData);
                }}
                tooltip={isClaimed ? "Already claimed" : "Click to claim"}
                tooltipOptions={{ position: 'top' }}
            />
        );
    };

    useEffect(() => {
        fetchLockedAmount();
    }, []);

    return (
        <div className="p-4">
            <Toast ref={toast} />
            <DataTable
                value={lockedData}
                paginator
                rows={5}
                responsiveLayout="scroll"
                emptyMessage="No locked amount history found"
                className="shadow-md rounded-lg"
            >
                <Column header="S.No" body={(rowData, options) => options.rowIndex + 1} />
                <Column field="amount" header="AI Credits" />
                <Column field="status" header="Status" />
                <Column
                    field="lockedAt"
                    header="Locked At"
                    body={(rowData) => new Date(rowData.lockedAt).toLocaleString()}
                />
                <Column header="Action" body={claimButtonTemplate} />
            </DataTable>
        </div>
    );
};

export default LockedHistory;