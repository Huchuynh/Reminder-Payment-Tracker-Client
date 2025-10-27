import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import CustomSubscriptionForm from '@/components/user/CustomSubscriptionForm'
import TemplateSubscriptionForm from '@/components/user/TemplateSubscriptionForm'
import React from 'react'

const NewMyService = () => {
    return <Tabs defaultValue="custom">
        <h1 className="form-title mb-5">
            Create Service
        </h1>
        <TabsList className="flex justify-center mb-5">
            <div>
                <TabsTrigger value="custom">Custom</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
            </div>
        </TabsList>
        <TabsContent value="custom">
            <CustomSubscriptionForm />
        </TabsContent>
        <TabsContent value="templates">
            <TemplateSubscriptionForm />
        </TabsContent>
    </Tabs>
}

export default NewMyService