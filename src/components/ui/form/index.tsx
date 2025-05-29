import Form from "./form";
import Item from "./item";
import Section from "./section";
import useForm from "./useForm";

const FormExport = Object.assign(Form, { Section, Item, useForm });
export default FormExport;