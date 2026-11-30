
import Image,{StaticImageData} from "next/image";

type Props={
    image:StaticImageData
    title:string
    link:string
}

export default function LinkWidget({image,title,link}:Props){

    return(
            <div className="">
                <a className="mt-0" target="_blank" rel="noreferrer" href={link}>
                    <Image className="w-8 h-8" 
                    src={image} alt={title}/> 
                    </a>
            </div>
    )
}