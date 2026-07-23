import React from 'react';
import styles from './Table.module.css';

export interface ColumnProps<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
}

export interface TableProps<T> {
  columns: ColumnProps<T>[];
  data: T[];
  rowKey: (row: T) => string | number;
  captionText?: string;
}

/**
 * Reusable responsive Table component designed for WCAG AAA Accessibility.
 * Employs standard table semantic tags, a caption, and a keyboard-focusable
 * overflow wrapper to allow keyboard-only users to scroll horizontal content.
 */
export function Table<T>({
  columns,
  data,
  rowKey,
  captionText
}: TableProps<T>) {
  return (
    <div
      className={styles.responsiveWrapper}
      tabIndex={0}
      role="region"
      aria-label={captionText ? `${captionText} (scrollable)` : 'Table content (scrollable)'}
    >
      <table className={styles.table}>
        {captionText && <caption className="sr-only">{captionText}</caption>}
        <thead className={styles.thead}>
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" className={styles.th}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={styles.tbody}>
          {data.map((row) => (
            <tr key={rowKey(row)} className={styles.tr}>
              {columns.map((col) => (
                <td key={col.key} className={styles.td}>
                  {col.render ? col.render(row) : (row as any)[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Table;
