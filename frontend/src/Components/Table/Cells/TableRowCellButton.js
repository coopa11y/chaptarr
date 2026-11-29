import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import Link from 'Components/Link/Link';
import TableRowCell from './TableRowCell';
import styles from './TableRowCellButton.css';

function TableRowCellButton({ className, renderAnchor, ...otherProps }) {
  const button = (
    <Link
      className={styles.button}
      type="button"
      {...otherProps}
    />
  );

  return (
    <TableRowCell className={classNames(styles.cell, className)}>
      {renderAnchor ? renderAnchor(button) : button}
    </TableRowCell>
  );
}

TableRowCellButton.propTypes = {
  className: PropTypes.string,
  renderAnchor: PropTypes.func
};

export default TableRowCellButton;
