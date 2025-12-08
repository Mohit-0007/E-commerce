  <div className="col-1 ">
                {image1 ? (<img src={image1} className='image-fluid w-100' />) : (<>
                  <label className="upload-box">
                    <i className="bi bi-cloud-upload"></i>
                    <span>Upload</span>
                    <input type="file" accept="image/*" {...register("image1",{validate:"image are required"})} onChange={(e) =>{const file = e.target.files[0];
                     if(file){
                       setImage1(e.target.files[0])
                     }
                     setValue("image",e.target.files)
                    }} />
                  </label>
                </>
                )}
            </div>

            {/* image 2 */}

            <div className="col-1 ">
              {image2 ? (<img src={image2} className='image-fluid w-100 ' />) : (<>
                <label className="upload-box">
                  <i className="bi bi-cloud-upload"></i>
                  <span>Upload</span>
                  <input type="file" accept="image/*" name='image' {...register("image2",{validate:true})} onChange={(e) => setImage2(URL.createObjectURL(e.target.files[0]))} />
                </label>
              </>
              )}
            </div>

            {/* image 3 */}

            <div className="col-1 ">
              {image3 ? (<img src={image3} className='image-fluid w-100 ' />) : (<>
                <label className="upload-box">
                  <i className="bi bi-cloud-upload"></i>
                  <span>Upload</span>
                  <input type="file" accept="image/*" name='image'{...register("image3",{validate:true})} onChange={(e) => setImage3(URL.createObjectURL(e.target.files[0]))} />
                </label>
              </>
              )}
            </div>

            {/* image 4 */}

           <div className="col-1 ">
              {image4 ? (<img src={image4} className='image-fluid w-100' />) : (<>
                <label className="upload-box">
                  <i className="bi bi-cloud-upload"></i>
                  <span>Upload</span>
                  <input type="file" accept="image/*" name='image' {...register("image4",{validate:true})} onChange={(e) => setImage4(URL.createObjectURL(e.target.files[0]))} />
                </label>
              </>
              )}
            </div>