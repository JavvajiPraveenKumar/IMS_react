import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Button,
  Typography,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import { IconButton, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility"; 
import Pagination from "../../components/Pagination";
import { getProducts } from "../../services/Product-services";
import "../../Css/pagination.css";

const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const fetchProducts = async () => {
    debugger
    try {
      const res = await getProducts();
      setProducts(res);
      setTotalRecords(res.data.totalCount);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, rowsPerPage]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page
  };

  const handleView =()=>{

  }
  const handleEdit =()=>{

  }
  const handleDelete =()=>{

  }
 
  return (
    <Box sx={{ padding: 3 }}>
      {/* Top header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">Product List</Typography>
        <Button variant="contained" color="primary">Create Product</Button>
      </Box>

      {/* Product Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 2 }}>
        <Table>
          {/* <TableHead sx={ backgroundColor: "#f5f5f5" } > */}
          <TableHead sx={{ backgroundColor: "#a6cef6ff" }} >
            <TableRow>
              <TableCell>Sl. No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Model</TableCell>
              <TableCell>Category</TableCell>
              {/* <TableCell>Brand</TableCell> */}
              <TableCell>Buy Price</TableCell>
              <TableCell>Selling Price</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products?.length > 0 ? (
              products.map((product, index) => (
                <TableRow key={product._id}>
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.model}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  {/* <TableCell>{product.brand}</TableCell> */}
                  <TableCell>₹{product.buy_price}</TableCell>
                  <TableCell>₹{product.sell_price}</TableCell>
                  <TableCell>{product.quantity}</TableCell>
                  <TableCell>

                    <Tooltip title="View">
                      <IconButton color="primary" onClick={() => handleView(product)}>
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton color="secondary" onClick={() => handleEdit(product)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton color="error" onClick={() => handleDelete(product._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
                
          ))
          ) : (
          <TableRow>
            <TableCell colSpan={6} align="center">
              No products found.
            </TableCell>
          </TableRow>
            )}
        </TableBody>
      </Table>
      {/* Pagination Section */}
      <Pagination sx={{ backgroundColor: "#a6cef6ff" }}
        totalCount={products.length}
        currentPage={page}
        rowsPerPage={limit}
        onPageChange={setPage}
        onRowsPerPageChange={(newLimit) => {
          setLimit(newLimit);
          setPage(0);
        }} />
    </TableContainer>
    </Box >
  );
};

export default ProductTable;
