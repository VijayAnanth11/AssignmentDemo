import { Table, TableBody, TableCell, TableRow } from "../ui/table";
import Badge from "../ui/badge/Badge";
import ComponentCard from "../../components/common/ComponentCard";
import Alert from "../../components/ui/alert/Alert";
import axios from 'axios';

export default function ContentMidle() {

  const borrowerDetails = {
    "id": "1",
    "name": "Sarah Dunn", //
    "email": "sarah.dunn@example.com", //
    "phone": "(355)123-4557", //
    "loan_amount": 300000, //
    "status": "In Review", //
    "employment": "At Tech Company", //
    "income": 120000,
    "existing_loan": 240000, //
    "credit_score": 720, //
    "source_of_funds": "Declared", //
    "risk_signal": "Missing Source of Funds declaration", //
    "ai_flags": [
      "Income Inconsistent with Bank statements",
      "High Debt-to-Income Ratio detected"
    ] //
  };


  const request = async () => {

    const id = 1;

    try {

      const postdata = {
        "action": 'request',
      };

      const res = await axios.post('http://localhost:8000/api/borrowers/' + { id } + '/request-documents', postdata, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
      });

      const resdata = await res.data;
      console.log(resdata);
      alert('Successfully!')
      window.location.reload();

    } catch (error) {
      console.log('Main Error', error);
      alert('Failed!')
      window.location.reload();
    }

  };


  const send = async () => {

    const id = 1;

    try {

      const postdata = {
        "action": 'send-valuer',
      };

      const res = await axios.post('http://localhost:8000/api/borrowers/' + { id } + '/send-valuer', postdata, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
      });

      const resdata = await res.data;
      console.log(resdata);
      alert('Successfully!')
      window.location.reload();

    } catch (error) {
      console.log('Main Error', error);
      alert('Failed!')
      window.location.reload();
    }

  };


  const approve = async () => {

    const id = 1;

    try {

      const postdata = {
        "action": 'approve',
      };

      const res = await axios.post('http://localhost:8000/api/borrowers/' + { id } + '/approve', postdata, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
      });

      const resdata = await res.data;
      console.log(resdata);
      alert('Successfully!')
      window.location.reload();

    } catch (error) {
      console.log('Main Error', error);
      alert('Failed!')
      window.location.reload();
    }

  };


  const escalate = async () => {

    const id = 1;

    try {

      const postdata = {
        "action": 'escalate',
      };

      const res = await axios.post('http://localhost:8000/api/borrowers/' + { id } + '/escalate', postdata, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
      });

      const resdata = await res.data;
      console.log(resdata);
      alert('Successfully!')
      window.location.reload();

    } catch (error) {
      console.log('Main Error', error);
      alert('Failed!')
      window.location.reload();
    }

  };


  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Borrower Details
          </h3>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
        <Table>
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Name
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400 font-semibold">
                {borrowerDetails.name}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Email
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.email}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Phone
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.phone}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Loan Amount
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.loan_amount}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Status
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                <Badge
                  size="sm"
                  color={
                    borrowerDetails.status === "Renew"
                      ? "primary"
                      : borrowerDetails.status === "New"
                        ? "primary"
                        : borrowerDetails.status === "In Review"
                          ? "warning"
                          : "success"
                  }
                >
                  {borrowerDetails.status}
                </Badge>
              </TableCell>
            </TableRow>

          </TableBody>
        </Table>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white mt-4 px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
        <div className="space-y-5 sm:space-y-6">
          <ComponentCard>
            {borrowerDetails.ai_flags.map((item) => (
              <Alert
                variant="warning"
                title="Warning Message"
                message={item}
                showLink={false}
              />
            ))}
          </ComponentCard>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <button onClick={request} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-error-500 text-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-error-600">
            Request
          </button>
          <button onClick={send} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-warning-500 text-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-warning-600">
            Send
          </button>
          <button onClick={approve} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-success-500 text-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-success-600">
            Approve
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white mt-4 px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
        <Table>
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Employment
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.employment}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Existing Loan
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.existing_loan}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Credit Score
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.credit_score}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Source of funds
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {borrowerDetails.source_of_funds}
              </TableCell>
            </TableRow>

          </TableBody>
        </Table>

        <ComponentCard>
          <Alert
            variant="error"
            title="Risk Message"
            message={borrowerDetails.risk_signal}
            showLink={false}
          />
        </ComponentCard>

        <button onClick={escalate} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-brand-500 text-white mt-3 px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-brand-600">
          Escalate
        </button>
      </div>
    </div>
  );

}
