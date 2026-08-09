import {useEffect,useState} from 'react'

export function useActiveSection(){
    const [activeSection,setActiveSection] = useState<string>('')
    useEffect(()=>{
        const observer = new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if(entry.isIntersecting){
                    setActiveSection(entry.target.id)
                }
            })
        },{rootMargin:'-40% 0px -60% 0px'})
        const sections = document.querySelectorAll('section[id]')
        sections.forEach((section)=>observer.observe(section))
        return () => observer.disconnect()
    },[])
    return activeSection;
}