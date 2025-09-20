import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useEffect, useState } from "react";
import PageLoader from "../../components/ui/PageLoader";
import { SwalError } from "../../utils/custom-alert";
import { getAdminTopUpHistory } from "../../api/admin-api";

const AdminTopUpHistory = () => {
  const [globalFilter, setGlobalFilter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userList, setUserList] = useState([]);

  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const response = await getAdminTopUpHistory();

      const formatted = response?.data?.map((entry) => ({
        id: entry._id,
        username: entry.userId?.username || "-",
        name: entry.userId?.name || "-",
        email: entry.userId?.email || "-",
        amount: entry.amount || 0,
        createdAt: entry.createdAt,
      }));

      setUserList(formatted);
    } catch (error) {
      console.log(error);
      SwalError.fire({
        icon: "error",
        title: "Error fetching users",
        text: error?.response?.data?.message || "Failed to fetch user list",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const serialNumberTemplate = (rowData, { rowIndex }) => {
    return rowIndex + 1;
  };

  const dateTimeTemplate = (rowData) => {
    return new Date(rowData.createdAt).toUTCString();
  };

  return (
    <>
      {loading && <PageLoader />}
      <div className="WithdrawalReport martop">
        <div className="dataTable ss-card martop">
          <DataTable
            value={userList}
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50, 100, 200, 500, 1000]}
            filterDisplay="row"
            globalFilter={globalFilter}
          >
            <Column
              style={{ width: "10%" }}
              body={serialNumberTemplate}
              header="S.No"
              sortable
            />
            <Column field="username" header="Username" filter sortable />
            <Column field="name" header="Name" filter sortable />
            <Column field="email" header="Email" filter sortable />
            <Column
              field="amount"
              header="TopUp Amount (USDT)"
              body={(rowData) => `${rowData.amount} USDT`}
              sortable
            />
            <Column
              field="createdAt"
              header="Top-Up Date"
              body={dateTimeTemplate}
              sortable
            />
          </DataTable>
        </div>
      </div>
    </>
  );
};

export default AdminTopUpHistory;
