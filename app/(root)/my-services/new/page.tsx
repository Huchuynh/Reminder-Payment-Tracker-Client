'use client';

import Loading from '@/components/shared/Loading'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import CustomSubscriptionForm from '@/components/user/CustomSubscriptionForm'
import TemplateSubscriptionForm from '@/components/user/TemplateSubscriptionForm'
import { getCurrentUser } from '@/hooks/auth/useGetCurrentUser'
import React from 'react'

const NewMyService = () => {
    const { currentUser, isLoading: isAuthLoading } = getCurrentUser();

    if (isAuthLoading) return <Loading message="Loading current user..." size="lg" />

    return <Tabs defaultValue="templates">
        <h1 className="form-title mb-5">
            Create Service
        </h1>
        <TabsList className="flex justify-center mb-5">
            <div>
                <TabsTrigger value="templates">Templates</TabsTrigger>
                <TabsTrigger value="custom">Custom</TabsTrigger>
            </div>
        </TabsList>
        <TabsContent value="templates">
            <TemplateSubscriptionForm currentUser={currentUser} />
        </TabsContent>
        <TabsContent value="custom">
            <CustomSubscriptionForm currentUser={currentUser} />
        </TabsContent>
    </Tabs>
}

export default NewMyService