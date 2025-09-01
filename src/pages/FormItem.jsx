import {useForm} from "react-hook-form";

const FormItem = ()=>{
const {register,handleSubmit,formState:{errors}}= useForm()
const onSubmit = (data)=>{
    console.log(data);
}
    return (
        <>
        <form onSubmit={handleSubmit(onSubmit)}>
           <div> <input type="text"
            {...register("name", {required:true})} className="border border-black" />
        {errors && <p className="text-red-500">this field is required</p>}</div>
        
        <div>
            <input type="number" {...register("age",{required:true})} className="border border-black"/>
            {errors && <p className="text-red-500">this field is required</p>}
        </div>
<button type="submit" className="bg-blue-300">submit</button>
        </form>

        </>
    )
}
export default FormItem;