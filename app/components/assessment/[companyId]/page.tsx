 // "use client"
 //import React, { memo, useState } from 'react';
import GetCompanyData from '../../company/GetCompanyData';
import HeaderAssessment from '../../common/HeaderAssessment';
import ChooseStars from '../../common/ChooseStars';
import GetAssessmentData from '../../company/GetAssessmentData';
import Image from 'next/image';

interface PageProps {
  params: Promise<{
    companyId: string;
  }>;
}

export default async function CompanyPage({ params}: PageProps) {
  const { companyId } = await  params; // Ensure it's awaited in newer Next.js 14/15 setups

    interface CompanyProps {
      companyData:{
      businessid: string;
      businessname: string;
      title: string;
      logo_url: string;
      }
  }

  console.log(`COMPANY ID =  `, companyId)


const companyData = await GetCompanyData({ id: companyId });

const { businessid, businessname, title, logo_url } = companyData;

  return(
    <div>
          <HeaderAssessment logo_url={logo_url} title={title}/>
          <ChooseStars companyId={companyId} />
          {/* <GetAssessmentData id={companyId} /> */}
    </div>
  )

}