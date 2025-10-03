import { ReactNode, useEffect, useMemo, useState } from "react";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Table as UITable,
} from "../ui/table";
import { Checkbox } from "../ui/checkbox";

export interface TableProps<T = unknown> {
  headings: string[];
  data: T[];
  fieldGenerator?: (value: T) => { [key: string]: ReactNode };
  rowKey?: string;
  hasCheckbox?: boolean;
  checkedRows?: T[];
  onCheckRows?: (value: T[]) => void;
}

export function Table<T = unknown>({
  headings,
  data,
  fieldGenerator,
  rowKey,
  hasCheckbox,
  checkedRows,
  onCheckRows,
}: TableProps<T>) {
  const dataKeys = useMemo(
    () =>
      rowKey
        ? data.map(
            (item) => (item as { [id: string]: string | number })[rowKey]
          )
        : [],
    [data, rowKey]
  );
  const checkedRowsKeys = useMemo(
    () =>
      rowKey && checkedRows
        ? checkedRows.map(
            (item) => (item as { [id: string]: string | number })[rowKey]
          )
        : [],
    [checkedRows, rowKey]
  );
  const [selected, setSelected] = useState(checkedRowsKeys);

  const isChecked = (key: string | number) => selected.includes(key);

  const allRowSelected = rowKey
    ? data.every((item) =>
        isChecked((item as { [id: string]: string | number })[rowKey])
      )
    : false;

  const selectAll = () => {
    if (allRowSelected) return setSelected([]);
    const all = new Set([...selected, ...dataKeys]);
    return setSelected(Array.from(all));
  };

  const selectRow = (row: T) => {
    if (!rowKey) return;
    const value = (row as { [id: string]: string | number })[rowKey];
    const isSelected = selected.includes(value);
    if (!isSelected) return setSelected((prev) => [...prev, value]);
    const filter = selected.filter((item) => item !== value);
    setSelected(filter);
  };

  useEffect(() => {
    if (hasCheckbox && rowKey && onCheckRows) {
      const selectedData = selected.reduce((res, prev) => {
        const findInChecked = checkedRows?.find(
          (item) => (item as { [id: string]: string | number })[rowKey] === prev
        );
        if (findInChecked) return [...res, findInChecked];
        const findInData = data?.find(
          (item) => (item as { [id: string]: string | number })[rowKey] === prev
        );
        if (findInData) return [...res, findInData];
        return res;
      }, [] as T[]);
      onCheckRows(selectedData);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  useEffect(() => {
    setSelected(checkedRowsKeys);
  }, [checkedRowsKeys]);

  return (
    <UITable>
      <TableHeader className="[&_tr]:border-none">
        <TableRow className="bg-blue-100/50 hover:bg-blue-100/50">
          {hasCheckbox && (
            <TableHead className="pl-5">
              <Checkbox checked={allRowSelected} onClick={selectAll} />
            </TableHead>
          )}
          {headings.map((h, key) => (
            <TableHead
              key={key}
              className="text-blue-zodiac font-semibold text-sm px-6"
            >
              {h}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((item, index) => (
          <TableRow
            key={
              rowKey
                ? (item as { [id: string]: string | number })[rowKey]
                : index
            }
            className="border-b-gray-100 border-b"
          >
            {hasCheckbox && (
              <TableCell className="pl-5">
                <Checkbox
                  onClick={() => selectRow(item)}
                  checked={
                    rowKey
                      ? selected.includes(
                          (item as { [id: string]: string | number })[rowKey]
                        )
                      : false
                  }
                />
              </TableCell>
            )}
            {Object.entries(fieldGenerator?.(item) ?? (item as object)).map(
              ([key, value]) => (
                <TableCell key={key} className="font-medium text-sm px-6 h-14">
                  {value}
                </TableCell>
              )
            )}
          </TableRow>
        ))}
      </TableBody>
    </UITable>
  );
}

export default Table;
