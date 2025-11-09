
const Mangas = (props:string | number|any) => {
  return (
    <div className="max-w-xl mw-auto px-4 mt-8">
        <div className="flex gap-4">
          <div className="max-w-2xs  relative mb-3">
            <img src={props.otaku.img.src} alt={props.otaku.img.alt}
            className="w-full h-[245px] object-cover rounded-md"
            />
            <span className="top-8 absolute  left-4 badge bg-black/25 p-4 rounded-md ">{props.otaku.badge}</span>
          </div>
          {/* contenu droit */}

        </div>
    </div>
  )
}

export default Mangas