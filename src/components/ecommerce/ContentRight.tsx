import { Table, TableBody, TableCell, TableRow } from "../ui/table";
import Badge from "../ui/badge/Badge";

export default function ContentRight() {

  const brokerDetails = {
    "name": "Robert Turner",
    "deals": 16,
    "approval_rate": "75%",
    "pending": 7660
  };

  const workflow = [
    "Deal Intake",
    "IDV & Credit Check",
    "Document Upload",
    "AI Validation",
    "Credit Committee",
    "Approval & Docs",
    "Funder Syndication"
  ]

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Broker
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
                {brokerDetails.name}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Deals
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                {brokerDetails.deals}
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Approval Rate
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                <Badge
                  size="sm"
                  color="success"
                >
                  {brokerDetails.approval_rate}
                </Badge>
              </TableCell>
            </TableRow>

            <TableRow className="">
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                Pending
              </TableCell>
              <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                <Badge
                  size="sm"
                  color="warning"
                >
                  {brokerDetails.pending}
                </Badge>
              </TableCell>
            </TableRow>

          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between mt-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Contact
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            Call
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            Email
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            Chat
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
        <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Work flow
            </h3>
          </div>
        </div>

        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
              {workflow.map((item) => (
                <TableRow className="">
                  <TableCell className="py-3 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {item}
                  </TableCell>
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color="success"
                    >
                      {item}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );

}
