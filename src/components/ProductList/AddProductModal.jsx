import { ErrorMessage, Field, Form, Formik } from "formik";
import s from "./ProductList.module.css";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addProduct } from "../../redux/productSlice";
import { useEffect } from "react";
const AddProductModal = ({ onClose }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);
  const initialValues = {
    name: "",
    count: 0,
    weight: "",
    comments: "",
  };
  const applySchema = Yup.object().shape({
    name: Yup.string().required("Is a required field"),
    count: Yup.number("It must be a number")
      .required("Is a required field")
      .min(0),
    weight: Yup.string().required("Is a required field"),
  });

  const handleSubmit = (values, actions) => {
    const product = {
      ...values,
      comments: [values.comments],
    };
    dispatch(addProduct(product));
    actions.resetForm();
    onClose();
  };

  return (
    <div className={s.modalBackdropAddProduct} onClick={onClose}>
      <div
        className={s.modalContentAddProduct}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={s.addProductWrapper}>
          <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={applySchema}
          >
            <Form className={s.addProductForm}>
              <label className={s.productLabel}>
                <span>Product:</span>
                <Field className={s.productItem} name="name" />
                <ErrorMessage name="name" />
              </label>
              <label className={s.productLabel}>
                <span>Count:</span>
                <Field className={s.productItem} name="count" />
                <ErrorMessage name="count" />
              </label>
              <label className={s.productLabel}>
                <span>Weight:</span>
                <Field className={s.productItem} name="weight" />
                <ErrorMessage name="weight" />
              </label>
              <label className={s.productLabel}>
                <span>Comments:</span>
                <Field
                  as="textarea"
                  className={s.productItem}
                  name="comments"
                />
                <ErrorMessage name="comments" />
              </label>
              <button
                className={`${s.productBtn} ${s.productBtnAcc}`}
                type="submit"
              >
                Accept
              </button>
              <button
                className={`${s.productBtn} ${s.productBtnDecl}`}
                type="button"
                onClick={onClose}
              >
                Decline
              </button>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;
