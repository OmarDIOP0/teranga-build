import type { FC, ReactNode } from "react";

interface TableProps {
  children: ReactNode;
  className?: string;
}
interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}
interface TableBodyProps {
  children: ReactNode;
  className?: string;
}
interface TableRowProps {
  children: ReactNode;
  className?: string;
}
interface TableCellProps {
  children: ReactNode;
  isHeader?: boolean;
  className?: string;
}

const Table: FC<TableProps> = ({ children, className }) => (
  <table className={`min-w-full ${className}`}>{children}</table>
);

const TableHeader: FC<TableHeaderProps> = ({ children, className }) => (
  <thead className={className}>{children}</thead>
);

const TableBody: FC<TableBodyProps> = ({ children, className }) => (
  <tbody className={className}>{children}</tbody>
);

const TableRow: FC<TableRowProps> = ({ children, className }) => (
  <tr className={className}>{children}</tr>
);

const TableCell: FC<TableCellProps> = ({ children, isHeader = false, className }) => {
  const CellTag = isHeader ? "th" : "td";
  return <CellTag className={` ${className}`}>{children}</CellTag>;
};

export { Table, TableHeader, TableBody, TableRow, TableCell };
