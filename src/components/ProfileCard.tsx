"use client";

import styled from "styled-components";
import avatar from "../assets/avatar.jpeg";

const Card = styled.div`
  width: 360px;
  background: #182246;
  border: 3px solid #d8d8d8;
  border-radius: 28px;
  padding: 40px 30px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  transition: 0.3s;

  &:hover {
    transform: translateY(-8px);
  }
`;

const Avatar = styled.img`
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 24px;
`;

const Name = styled.h2`
  color: white;
  font-size: 42px;
  font-weight: bold;
  margin-bottom: 20px;
`;

const Bio = styled.p`
  color: #eeeeee;
  font-size: 20px;
  line-height: 1.8;
  margin-bottom: 40px;
`;

const ButtonArea = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
`;

const Button = styled.button`
  width: 130px;
  height: 55px;
  border: none;
  border-radius: 30px;
  background: #45e8dd;
  color: #111;
  font-size: 24px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #67f5ec;
    transform: scale(1.05);
  }
`;

export default function ProfileCard() {
  return (
    <Card>
      <Avatar src={avatar} alt="プロフィール画像" />

      <Name>小川 弘能</Name>

      <Bio>
        Webエンジニアを目指して勉強中です。
        <br />
        ReactやAWSを学びながら
        <br />
        ポートフォリオを制作しています。
      </Bio>

      <ButtonArea>
        <Button>GitHub</Button>
        <Button>X</Button>
      </ButtonArea>
    </Card>
  );
}