import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const AdminPanel = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  // image states
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);

  const submit = (data) => {
    const formData = new FormData();

    formData.append("product", data.product);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("subcategory", data.subcategory);
    formData.append("price", data.price);
    formData.append("bestseller", data.bestseller);

    data.sizes.map((s) => formData.append("sizes", s));

    // Append images
    formData.append("image1", image1);
    formData.append("image2", image2);
    formData.append("image3", image3);
    formData.append("image4", image4);

    axios.post("http://localhost:3000/api/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => console.log(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container my-5">
      <h4 className="fw-semibold mb-4">Upload Product</h4>

      <form onSubmit={handleSubmit(submit)} encType="multipart/form-data">

        {/* Images Row */}
        <div className="row">

          {/* Image 1 */}
          <div className="col-lg-1 col-md-2 col-3">
            {image1 ? (
              <img src={URL.createObjectURL(image1)} className="img-fluid" />
            ) : (
              <label className="upload-box">
                <i className="bi bi-cloud-upload"></i>
                <span>Upload</span>
                <input type="file" accept="image/*" name="image1" onChange={(e) => setImage1(e.target.files[0])}
                />
              </label>
            )}
          </div>

          {/* Image 2 */}
        <div className="col-lg-1 col-md-2 col-3">
            {image2 ? (
              <img src={URL.createObjectURL(image2)} className="img-fluid" />
            ) : (
              <label className="upload-box">
                <i className="bi bi-cloud-upload"></i>
                <span>Upload</span>
                <input  type="file"  accept="image/*"  name="image2"  onChange={(e) => setImage2(e.target.files[0])}
                />
              </label>
            )}
          </div>

          {/* Image 3 */}
          <div className="col-lg-1 col-md-2 col-3">
            {image3 ? (
              <img src={URL.createObjectURL(image3)} className="img-fluid" />
            ) : (
              <label className="upload-box">
                <i className="bi bi-cloud-upload"></i>
                <span>Upload</span>
                <input type="file" accept="image/*" name="image3" onChange={(e) => setImage3(e.target.files[0])}
                />
              </label>
            )}
          </div>

          {/* Image 4 */}
         <div className="col-lg-1 col-md-2 col-2">
            {image4 ? (
              <img src={URL.createObjectURL(image4)} className="img-fluid" />
            ) : (
              <label className="upload-box">
                <i className="bi bi-cloud-upload"></i>
                <span>Upload</span>
                <input type="file" accept="image/*" name="image4" onChange={(e) => setImage4(e.target.files[0])}
                />
              </label>
            )}
          </div>
        </div>

        {/* Product Name */}
        <div className="col-6 my-3">
          <label className="form-label">Product Name</label>
          <input className="form-control" {...register("product", { required: true })}
          />
        </div>

        {/* Description */}
        <div className="col-6 my-3">
          <label className="form-label">Description</label>
          <input
            className="form-control"
            {...register("description", { required: true })}
          />
        </div>

        {/* Category, Subcategory, Price */}
        <div className="row my-4">
          <div className="col-md-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              {...register("category", { required: true })}
            >
              <option value="">Select</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Subcategory</label>
            <select
              className="form-select"
              {...register("subcategory", { required: true })}
            >
              <option value="">Select</option>
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Footwear">Footwear</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Price</label>
            <input
              type="number"
              className="form-control"
              {...register("price", { required: true })}
            />
          </div>
        </div>

        {/* Sizes */}
        <div className="col-12 my-3">
          <label className="form-label d-block">Sizes</label>
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <label key={size} className="btn btn-outline-dark mx-2">
              <input
                type="checkbox"
                className="d-none"
                {...register("sizes")}
                value={size}
              />
              {size}
            </label>
          ))}
        </div>

        {/* Bestseller */}
        <div className="form-check my-3">
          <input
            className="form-check-input"
            type="checkbox"
            {...register("bestseller")}
          />
          <label className="form-check-label">Add to Bestseller</label>
        </div>

        <button className="btn btn-dark rounded-0">Add Product</button>
      </form>
    </div>
  );
};

export default AdminPanel;
