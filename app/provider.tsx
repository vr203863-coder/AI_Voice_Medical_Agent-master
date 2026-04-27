'use client'
import React, { useState } from 'react';
import { UserDetailContext } from '@/context/UserDetailContext';

function Provider({ children }: { children: React.ReactNode }) {

  const [userDetail, setUserDetail] = useState({
    name: "Demo User",
    email: "demo@gmail.com",
    credits: 10
  });

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      {children}
    </UserDetailContext.Provider>
  );
}

export default Provider;