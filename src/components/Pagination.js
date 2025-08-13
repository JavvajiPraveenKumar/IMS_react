import React from "react";
import "../Css/pagination.css";
import {
  MenuItem,
  Select,
  Typography,
  IconButton,
} from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";


const Pagination = ({
  totalCount,
  currentPage,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [10, 20, 50, 100, 200],
}) => {
  const totalPages = Math.ceil(totalCount / rowsPerPage);

  const handleBack = () => {
    if (currentPage > 0) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination-container">
      <div className="pagination-section">
        <Typography variant="body2">Rows per page:</Typography>
        <Select
          size="small"
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(parseInt(e.target.value))}
          className="rows-select"
        >
          {rowsPerPageOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </div>

      <div className="pagination-info">
        <Typography variant="body2">
          {currentPage * rowsPerPage + 1}-
          {Math.min((currentPage + 1) * rowsPerPage, totalCount)} of {totalCount}
        </Typography>

        <IconButton onClick={handleBack} disabled={currentPage === 0}>
          <ArrowBackIos fontSize="small" />
        </IconButton>

        <IconButton
          onClick={handleNext}
          disabled={currentPage >= totalPages - 1}
        >
          <ArrowForwardIos fontSize="small" />
        </IconButton>
      </div>
    </div>
  );
};

export default Pagination;
