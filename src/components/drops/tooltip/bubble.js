import React from "react"
import styled from "styled-components"
import Container from "@/components/drops/container"
import { Text } from "@/components/typography"
import TooltipInk from "./tooltipInk"

const TooltipText = styled(Text).attrs({ color: "tooltipText" })`
  font-size: 13px;
  line-height: 18px;
`

export const isTitleDescription = content =>
  !!content &&
  typeof content === "object" &&
  !Array.isArray(content) &&
  !React.isValidElement(content) &&
  ("title" in content || "description" in content)

const renderBody = content => {
  if (typeof content === "string") return <TooltipText>{content}</TooltipText>
  if (isTitleDescription(content)) {
    const { title, description } = content
    return (
      <>
        {title ? <TooltipText strong>{title}</TooltipText> : null}
        {description ? <TooltipText>{description}</TooltipText> : null}
      </>
    )
  }
  return content
}

const Surface = styled(Container).attrs({ gap: 0.5, color: "tooltipText" })`
  font-size: 13px;
  line-height: 18px;
`

const TooltipBubble = ({ content, ...rest }) => (
  <Surface {...rest}>
    <TooltipInk>{renderBody(content)}</TooltipInk>
  </Surface>
)

export default TooltipBubble
