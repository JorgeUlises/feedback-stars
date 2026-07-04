import Image from 'next/image';

export default async function HeaderAssessment({ logo_url, title }) {
    return(
            <div style={{ 
          fontFamily: 'sans-serif', 
          maxWidth: '480px', 
          padding: '20px', 
          // border: '1px solid #e0e0e0', 
          // borderRadius: '8px',
          textAlign: 'center',
        }} className="h-fit">
    
          <div style={{ position: 'relative', width: '400px', height: '300px' }}>
            <Image 
              src={`/logo/images/${logo_url}`}
              alt="Logo 3" 
              width={400} 
              height={300} 
          /> 
          </div>
    
        <h3 className="text-3xl font-bold underline">{title}</h3>
    
        </div>
    )
}