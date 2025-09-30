"use client"

import type React from "react"
import { useState } from "react"
import { Layout } from "antd"
import { Outlet } from "react-router-dom"
import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"

const { Content } = Layout

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false)

  return (
    <Layout className="min-h-screen">
      <Sidebar collapsed={collapsed} />
      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: "margin-left 0.2s" }}>
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />
        <Content className="bg-gray-50 p-6">
          <Outlet /> {/* Thay {children} bằng <Outlet /> */}
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout